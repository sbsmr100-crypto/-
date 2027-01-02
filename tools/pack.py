"""주제 폴더의 원고와 사진을 압축파일 하나로 묶는다(다운로드용).

사용: python3 tools/pack.py "output/<키워드>" ["output/<키워드2>" ...]
결과: output/<키워드>/<키워드>.zip
  원고/  post.md(원문), post.html(그림 포함 미리보기), post.txt(블로그에 붙여 넣기용 본문)
  사진/  본문 그림을 글에 나오는 순서대로 01_, 02_ … 붙여서
  썸네일/ thumb1~3.png, 배경/ bg*.png
  클립/  clip.mp4, cover*.png (있을 때만)
"""

import pathlib
import re
import sys
import zipfile


def plain(md: str) -> str:
    """마크다운 기호를 걷어 내고, 그림 자리는 [사진 01: 파일명]으로 남긴다."""
    n = 0

    def img(m):
        nonlocal n
        n += 1
        return f"[사진 {n:02d}: {m.group(1)}]"

    t = re.sub(r"^!\[([^\]]*)\]\([^)]*\)\s*$", img, md, flags=re.M)
    t = re.sub(r"^>\s*", "", t, flags=re.M).replace("**", "")
    t = re.sub(r"^#\s+", "", t, flags=re.M)
    return t


def pack(folder: pathlib.Path) -> pathlib.Path:
    md = (folder / "post.md").read_text()
    figs = re.findall(r"!\[[^\]]*\]\(([^)]+\.png)\)", md)
    out = folder / f"{folder.name}.zip"
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("원고/post.md", md)
        z.writestr("원고/post.txt", plain(md))
        if (folder / "post.html").exists():
            z.write(folder / "post.html", "원고/post.html")
        for i, f in enumerate(figs, 1):
            if (folder / f).exists():
                z.write(folder / f, f"사진/{i:02d}_{f}")
        for pat, sub in (("thumb*.png", "썸네일"), ("bg*.png", "배경"), ("cover*.png", "클립"), ("clip.mp4", "클립")):
            for p in sorted(folder.glob(pat)):
                z.write(p, f"{sub}/{p.name}")
        if (folder / "clip_script.md").exists():
            z.write(folder / "clip_script.md", "클립/clip_script.md")
    return out


if __name__ == "__main__":
    for a in sys.argv[1:]:
        p = pack(pathlib.Path(a))
        with zipfile.ZipFile(p) as z:
            print(p, f"{p.stat().st_size / 1e6:.1f}MB", len(z.namelist()), "files")
