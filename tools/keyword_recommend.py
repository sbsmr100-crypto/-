"""지금 '홈판 노출 + 검색 수요'가 큰 키워드·주제를 찾아 추천 후보를 정리한다.

사용: python3 tools/keyword_recommend.py [--dir 33] [--pages 30] [--top 3]
결과: output/_keyword_reco/<날짜_시각>.md / .json

신호 (네이버 정확한 검색량은 검색광고 API 키가 있어야 해서, 공개된 신호로 추정한다)
- 홈판: 블로그 홈 주제판(33=비즈니스·경제, 부동산 포함)에 지금 걸린 글의 제목에서 반복되는 말 × 공감·댓글
- 뉴스: 네이버 뉴스 경제(금융·증권·산업·부동산·생활경제) 헤드라인에 같은 말이 얼마나 나오나
- 자동완성: 앞 두 글자만 쳤을 때 이 키워드가 몇 번째로 뜨는지(인기도) + 딸린 연관 검색어 수
- 신선도: 네이버 블로그 검색 상위 글 중 최근 3일 안에 쓴 글 비율(지금 달아오른 주제인지)
- 구글 트렌드: 한국 일간 급상승 검색어에 걸리면 가산
"""

from __future__ import annotations

import argparse
import collections
import datetime as dt
import html
import json
import math
import pathlib
import re
import sys
import time
import urllib.parse

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from naver_ref import ROOT, UA_PC, _json, get  # noqa: E402

KST = dt.timezone(dt.timedelta(hours=9))
NEWS_SECTIONS = ["101", "101/259", "101/258", "101/261", "101/260", "101/310"]  # 경제·금융·증권·산업·부동산·생활경제
PARTICLES = ["으로", "에서", "에게", "까지", "부터", "이라", "에는", "은", "는", "이", "가", "을", "를", "의", "에", "도", "로", "만", "과", "와"]
STOP = set("""이유 방법 정리 총정리 오늘 지금 진짜 최근 전망 분석 이번 올해 내년 새해 가지 무엇 어떻게 얼마 정말 그리고 하지만 위한 대한 관련
소식 뉴스 이야기 생각 후기 추천 비교 꿀팁 사람 우리 나의 내가 제가 시작 결과 기준 포함 확인 가능 신청 조건 주가 종목 투자 주식 시장 경제
이제 벌써 결국 다시 바로 이렇게 그래서 때문 이후 이전 동안 하루 한번 모든 가장 제일 많이 너무 아직 계속 역대 사상 기록 발표 공개 예정
달라지는 바뀌는 달라진 정책 제도 한국 국내 미국 글로벌 세계 2025 2026 2027 1월 12월 TOP 수익 수익률 월급 부자 돈 만원 억원 억 원 달러
최대 최소 이만큼 1인당 이것 여기 동네 근황 난리 ㄷㄷ 소름 대박 충격 반전 뜻밖 희소식 전례 없는 기다린 기다리세요 드디어 여보 우리도 지급 팔린 feat 이러다 이래서 그동안 괜히 하나 정도 역대급 이만큼 얼마나 무려
월요일 화요일 수요일 목요일 금요일 토요일 일요일 전에 vs 알았는데 몰랐는데 있었네""".split())
BROAD = set("서울 아파트 부동산 반도체 집값 경기 금리 환율 코스피 코스닥 증시 은행 세금 연금 정부 대통령 기업".split())


def tokens(title: str) -> list[str]:
    t = html.unescape(re.sub(r"<[^>]+>", " ", title))
    out = []
    for w in re.findall(r"[가-힣A-Za-z0-9]+", t):
        if len(w) >= 3:
            for p in PARTICLES:
                if w.endswith(p) and len(w) - len(p) >= 2:
                    w = w[: -len(p)]
                    break
        if len(w) < 2 or w in STOP or w.isdigit() or re.fullmatch(r"\d+[년월일만억원%배]*", w):
            out.append("")  # 끊김 표시(바이그램이 건너뛰지 않게)
            continue
        out.append(w)
    return out


def home_posts(directory: int, pages: int) -> list[dict]:
    rows = []
    for p in range(1, pages + 1):
        try:
            res = _json(get(f"https://section.blog.naver.com/ajax/DirectoryPostList.naver?directorySeq={directory}&pageNo={p}",
                            UA_PC, "https://section.blog.naver.com/"))["result"]["postList"]
        except Exception:
            break
        if not res:
            break
        for x in res:
            rows.append({"title": html.unescape(x.get("title") or ""), "url": x.get("postUrl"),
                         "sym": int(x.get("sympathyCnt") or 0), "cmt": int(x.get("commentCnt") or 0),
                         "at": dt.datetime.fromtimestamp((x.get("addDate") or 0) / 1000, KST)})
        time.sleep(0.25)
    return rows


def weight(p: dict, now: dt.datetime) -> float:
    fresh = 1.5 if (now - p["at"]).total_seconds() < 86400 else 1.0
    return math.log1p(p["sym"] + 2 * p["cmt"]) * fresh


def candidates(posts: list[dict], now: dt.datetime) -> dict[str, dict]:
    c: dict[str, dict] = collections.defaultdict(lambda: {"score": 0.0, "posts": []})
    for i, p in enumerate(posts):
        w = weight(p, now)
        tk = tokens(p["title"])
        grams = {t for t in tk if t}
        grams |= {f"{a} {b}" for a, b in zip(tk, tk[1:]) if a and b}
        for g in grams:
            c[g]["score"] += w
            c[g]["posts"].append(i)
    c = {k: v for k, v in c.items() if len(v["posts"]) >= 3}
    # 바이그램이 단어 하나와 거의 같은 글 묶음이면 바이그램만 남긴다(더 구체적인 키워드)
    for k in [k for k in c if " " in k]:
        for part in k.split():
            if part in c and len(c[k]["posts"]) >= 0.7 * len(c[part]["posts"]):
                c.pop(part, None)
    return c


def refine(k: str, v: dict, posts: list[dict]) -> str:
    """'서울'처럼 넓은 단어는 그 글들에서 가장 많이 같이 나온 말을 붙여 구체적인 주제로 만든다."""
    if " " in k or k not in BROAD:
        return k
    co = collections.Counter()
    for i in v["posts"]:
        co.update({t for t in tokens(posts[i]["title"]) if t and t != k and t not in BROAD})
    if co:
        w, n = co.most_common(1)[0]
        if n >= 0.25 * len(v["posts"]):
            return f"{k} {w}"
    return k


def popularity(k: str) -> float:
    """자동완성에서 앞 두 글자만 쳤을 때 이 키워드가 몇 번째로 뜨나(높을수록 많이 찾는 말)."""
    head = k.split()[0]
    key = k.replace(" ", "")
    for q in ([head[:2]] if len(head) > 2 else []) + [head]:
        sug = [x.replace(" ", "") for x in autocomplete(q)]
        for i, x in enumerate(sug):
            if x == key or (x.startswith(key) and len(x) - len(key) <= 3):
                return round(1 - i / 10, 2)
        time.sleep(0.15)
    return 0.0


def news_headlines() -> list[str]:
    out = []
    for s in NEWS_SECTIONS:
        url = f"https://news.naver.com/section/{s}" if "/" not in s else f"https://news.naver.com/breakingnews/section/{s}"
        out += [html.unescape(h) for h in re.findall(r'sa_text_strong">([^<]+)', get(url, UA_PC, "https://news.naver.com/"))]
        time.sleep(0.2)
    return list(dict.fromkeys(out))


def google_trends() -> list[tuple[str, str]]:
    x = get("https://trends.google.com/trending/rss?geo=KR", UA_PC, "https://trends.google.com/")
    return re.findall(r"<item>\s*<title>(.*?)</title>\s*<ht:approx_traffic>(.*?)</ht:approx_traffic>", x)


def autocomplete(q: str) -> list[str]:
    u = ("https://ac.search.naver.com/nx/ac?con=1&frm=nv&ans=2&r_format=json&r_enc=UTF-8&r_unicode=0&t_koreng=1"
         "&run=2&rev=4&q_enc=UTF-8&st=100&q=" + urllib.parse.quote(q))
    try:
        return [i[0] for i in json.loads(get(u, UA_PC, "https://www.naver.com/"))["items"][0] if i and i[0] != q]
    except Exception:
        return []


def freshness(q: str, today: dt.date) -> float | None:
    """검색이 막히면(보안문자) None: 점수에서 빼고 중립값으로 둔다."""
    s = get("https://search.naver.com/search.naver?ssc=tab.blog.all&query=" + urllib.parse.quote(q), UA_PC, "https://www.naver.com/")
    if "captcha" in s or "blog.naver.com" not in s:
        return None
    dates = re.findall(r"(\d+)(분|시간|일) 전|(20\d\d)\.\s?(\d{1,2})\.\s?(\d{1,2})\.", s)[:15]
    if not dates:
        return None
    recent = 0
    for n, unit, y, m, d in dates:
        if unit:
            recent += unit != "일" or int(n) <= 3
        else:
            recent += (today - dt.date(int(y), int(m), int(d))).days <= 3
    return recent / len(dates)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dir", type=int, default=33)
    ap.add_argument("--pages", type=int, default=30)
    ap.add_argument("--top", type=int, default=3)
    ap.add_argument("--probe", type=int, default=15, help="자동완성·검색 신선도를 확인할 후보 수")
    a = ap.parse_args()
    now = dt.datetime.now(KST)

    posts = home_posts(a.dir, a.pages)
    cand = candidates(posts, now)
    heads = news_headlines()
    trends = google_trends()
    print(f"홈판 글 {len(posts)}개 · 후보 {len(cand)}개 · 뉴스 헤드라인 {len(heads)}개 · 구글 트렌드 {len(trends)}개", file=sys.stderr)

    ranked = sorted(cand.items(), key=lambda kv: -kv[1]["score"])[: a.probe]
    rows = []
    seen = set()
    for k0, v in ranked:
        k = refine(k0, v, posts)
        words = k.split()
        if frozenset(words) in seen:  # '호남 반도체' / '반도체 호남' 같은 중복
            continue
        seen.add(frozenset(words))
        match = [i for i in v["posts"] if all(w in posts[i]["title"] for w in words)] or v["posts"]
        news = [h for h in heads if all(w in h.replace(" ", "") for w in words)]
        tr = [(t, n) for t, n in trends if k.replace(" ", "") in t.replace(" ", "") or t.replace(" ", "") in k.replace(" ", "")]
        ac = autocomplete(k)
        fr = freshness(k, now.date())
        pop = round(max(popularity(k), popularity(k0) * 0.8 if k != k0 else 0), 2)
        ps = sorted((posts[i] for i in match), key=lambda p: -p["sym"])
        rows.append({"keyword": k, "home_score": round(sum(weight(posts[i], now) for i in match), 1), "home_posts": len(match),
                     "home_sym": sum(p["sym"] for p in ps), "news": news[:5], "news_hits": len(news),
                     "trends": tr, "autocomplete": ac, "fresh": None if fr is None else round(fr, 2), "idx": match, "popularity": pop, "broad": k0 in BROAD and k == k0,
                     "top_posts": [{"title": p["title"], "sym": p["sym"], "cmt": p["cmt"], "url": p["url"]} for p in ps[:4]]})
        time.sleep(1.2)  # 검색 페이지는 빠르게 여러 번 부르면 보안문자가 뜬다

    mx = lambda key: max([r[key] for r in rows] + [1e-9])  # noqa: E731
    for r in rows:
        r["score"] = round(100 * (0.4 * r["home_score"] / mx("home_score") + 0.15 * min(r["news_hits"], 5) / 5
                                  + 0.2 * r["popularity"] + 0.1 * min(len(r["autocomplete"]), 10) / 10
                                  + 0.1 * (0.5 if r["fresh"] is None else r["fresh"]) + 0.05 * bool(r["trends"])) * (0.6 if r["broad"] else 1), 1)
    rows.sort(key=lambda r: -r["score"])
    picks, used = [], set()
    for r in rows:
        ws = set(r["keyword"].split())
        if ws & used or r["broad"]:  # 넓은 단어 하나로는 글감이 안 된다
            continue
        # 이미 고른 주제와 같은 글들에서 나온 키워드면(예: 삼성전자·SK하이닉스) 건너뛴다
        if any(len(set(r["idx"]) & set(q["idx"])) >= 0.4 * len(r["idx"]) for q in picks):
            continue
        picks.append(r)
        used |= ws
        if len(picks) == a.top:
            break

    out = ROOT / "output" / "_keyword_reco"
    out.mkdir(parents=True, exist_ok=True)
    stamp = now.strftime("%Y%m%d_%H%M")
    (out / f"{stamp}.json").write_text(json.dumps({"at": now.isoformat(), "picks": picks, "all": rows}, ensure_ascii=False, indent=1, default=str))
    md = [f"# 키워드 추천 · {now:%Y-%m-%d %H:%M} (KST)", "",
          f"홈판(주제판 {a.dir}) 글 {len(posts)}개 · 뉴스 헤드라인 {len(heads)}개 · 구글 트렌드 {len(trends)}개 기준", "",
          "| 순위 | 키워드 | 점수 | 홈판 글(공감 합) | 뉴스 | 자동완성 인기 | 최근3일 비율 | 구글트렌드 |", "|---|---|---|---|---|---|---|---|"]
    for i, r in enumerate(rows, 1):
        md.append(f"| {i} | {r['keyword']} | {r['score']} | {r['home_posts']}({r['home_sym']}) | {r['news_hits']} | {r['popularity']} | {'검색 막힘' if r['fresh'] is None else format(r['fresh'], '.0%')} | {', '.join(t for t, _ in r['trends']) or '-'} |")
    for i, r in enumerate(picks, 1):
        md += ["", f"## 추천 {i}. {r['keyword']}",
               "- 홈판 상위 글: " + " / ".join(f"{p['title']}(공감 {p['sym']})" for p in r["top_posts"]),
               "- 뉴스: " + (" / ".join(r["news"][:3]) or "-"),
               "- 자동완성 연관어: " + (", ".join(r["autocomplete"][:8]) or "-")]
    (out / f"{stamp}.md").write_text("\n".join(md))
    print(out / f"{stamp}.md")


if __name__ == "__main__":
    main()
