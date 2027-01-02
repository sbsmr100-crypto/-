// 썸네일 틀용 배경 장면(실사 느낌 일러스트). scene 이름으로 SVG 문자열을 돌려준다.
(function(){
const R=(a,b)=>a+Math.random()*(b-a);
let seed=7;Math.random=function(){seed=(seed*9301+49297)%233280;return seed/233280};
const defs=`<defs>
 <filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>
 <filter id="blur5"><feGaussianBlur stdDeviation="5"/></filter>
 <filter id="blur10"><feGaussianBlur stdDeviation="10"/></filter>
 <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc3dc"/><stop offset="1" stop-color="#e9e4d6"/></linearGradient>
 <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a67"/><stop offset=".55" stop-color="#a06a7a"/><stop offset="1" stop-color="#f0b27a"/></linearGradient>
 <linearGradient id="skyWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d7a7"/><stop offset="1" stop-color="#f9efe0"/></linearGradient>
 <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d8a84"/><stop offset="1" stop-color="#5d5a55"/></linearGradient>
 <radialGradient id="glow"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
 <pattern id="wood" width="1080" height="60" patternUnits="userSpaceOnUse"><rect width="1080" height="60" fill="#a0744f"/><path d="M0 20 Q270 10 540 22 T1080 18" stroke="#8a6140" stroke-width="3" fill="none"/><path d="M0 45 Q300 52 600 40 T1080 46" stroke="#b5896a" stroke-width="2" fill="none"/></pattern>
</defs>`;
const S={};
// ① 주택가 골목 (전신주·전깃줄·낮은 집)
S.alley=()=>{const vx=560,vy=430;let g=`<rect width="1080" height="1080" fill="url(#skyDay)"/>`;
 g+=`<g filter="url(#blur2)"><rect x="470" y="300" width="60" height="140" fill="#b9b3a6"/><rect x="600" y="280" width="70" height="160" fill="#c8c1b2"/><rect x="520" y="330" width="40" height="110" fill="#d5cfc2"/></g>`;
 g+=`<polygon points="${vx-30},${vy} ${vx+30},${vy} 1080,1080 0,1080" fill="url(#road)"/>`;
 g+=`<polygon points="${vx-30},${vy} ${vx-20},${vy} 330,1080 0,1080" fill="#b5a48f"/><polygon points="${vx+20},${vy} ${vx+30},${vy} 1080,1080 760,1080" fill="#b29c86"/>`;
 g+=`<polygon points="${vx},${vy+4} ${vx+4},${vy+4} 600,1080 560,1080" fill="#ece6d8" opacity=".7"/>`;
 // 왼쪽 건물들
 const L=[[0,120,300,980,'#d9d2c4'],[260,220,420,760,'#cfc6b5'],[400,300,490,560,'#bdb4a3']];
 L.forEach(([x1,y1,x2,y2,c])=>{g+=`<polygon points="${x1},${y1} ${x2},${y1+(y2-y1)*.2} ${x2},${y2} ${x1},${y2+80}" fill="${c}"/>`;
   for(let i=0;i<4;i++){const yy=y1+60+i*(y2-y1)/5;g+=`<rect x="${x1+20}" y="${yy}" width="${(x2-x1)*.35}" height="${(y2-y1)/9}" fill="#6e7f8a" opacity=".55"/>`}});
 g+=`<rect x="0" y="540" width="230" height="40" fill="#7c4a3a"/><rect x="0" y="580" width="230" height="300" fill="#3c3a38" opacity=".75"/>`;
 // 오른쪽 기와집
 const Rr=[[1080,260,820,900],[820,330,700,650],[700,380,640,520]];
 Rr.forEach(([x1,y1,x2,y2],i)=>{g+=`<polygon points="${x1},${y1+60} ${x2},${y1+60+(y2-y1)*.15} ${x2},${y2} ${x1},${y2+90}" fill="${['#e8e3d8','#ddd6c8','#cbc3b3'][i]}"/>`;
   g+=`<polygon points="${x1+20},${y1+70} ${x2-14},${y1+60+(y2-y1)*.15+8} ${x2+10},${y1+20} ${x1},${y1-20}" fill="${['#4a4a52','#55555d','#62626a'][i]}"/>`;
   g+=`<rect x="${x2+20}" y="${y1+140}" width="${(x1-x2)*.4}" height="${(y2-y1)*.25}" fill="#7a6a58" opacity=".6"/>`});
 // 전신주 + 전깃줄
 [[300,60,22],[700,200,14],[620,300,8]].forEach(([x,y,w])=>{g+=`<rect x="${x}" y="${y}" width="${w}" height="${1080-y-(w<10?560:w<20?330:60)}" fill="#6b6660"/><rect x="${x-w*2}" y="${y+40}" width="${w*5}" height="${w*.6}" fill="#5a5550"/>`});
 for(let i=0;i<6;i++){g+=`<path d="M-20 ${70+i*18} Q320 ${160+i*14} 711 ${240+i*6}" stroke="#2f2f2f" stroke-width="2" fill="none" opacity=".7"/><path d="M711 ${240+i*6} Q660 ${290+i*4} 624 ${330+i*3}" stroke="#2f2f2f" stroke-width="1.5" fill="none" opacity=".6"/>`}
 g+=`<rect x="990" y="560" width="14" height="420" fill="#e0b62c"/><circle cx="170" cy="610" r="26" fill="#c23b2f"/>`;
 return g};
// ② 전통시장 골목 (천장 아케이드·천막·전구)
S.market=()=>{const vx=540,vy=470;let g=`<rect width="1080" height="1080" fill="#3b3430"/>`;
 g+=`<polygon points="0,0 1080,0 ${vx+80},${vy-120} ${vx-80},${vy-120}" fill="#d8cfbf"/>`;
 for(let i=0;i<9;i++){const t=i/9,y=t*(vy-120);g+=`<line x1="${t*(vx-80)}" y1="${y}" x2="${1080-t*(1080-vx-80)}" y2="${y}" stroke="#a79c8a" stroke-width="${6-t*5}"/>`}
 g+=`<rect x="${vx-80}" y="${vy-120}" width="160" height="140" fill="#f4e7c9" filter="url(#blur5)"/>`;
 g+=`<polygon points="${vx-80},${vy+20} ${vx+80},${vy+20} 1080,1080 0,1080" fill="#6f6860"/>`;
 const col=['#c0392b','#2e8b57','#e1a21b','#2c6fb0','#d35400','#8e44ad'];
 for(let side of [-1,1]){for(let i=0;i<6;i++){const t=i/6,t2=(i+1)/6;const x1=side<0?t*(vx-80):1080-t*(1080-vx-80),x2=side<0?t2*(vx-80):1080-t2*(1080-vx-80);
   const y1=t*(vy-120)+120*(1-t)+t*140,y2=t2*(vy-120)+120*(1-t2)+t2*140;const b1=1080-t*(1080-vy-20),b2=1080-t2*(1080-vy-20);
   g+=`<polygon points="${x1},${y1} ${x2},${y2} ${x2},${b2} ${x1},${b1}" fill="#4a403a"/>`;
   g+=`<polygon points="${x1},${y1} ${x2},${y2} ${x2},${y2+60*(1-t2)+14} ${x1},${y1+60*(1-t)+14}" fill="${col[(i+(side>0?3:0))%6]}"/>`;
   for(let k=0;k<5;k++){const xx=x1+(x2-x1)*(k+.5)/5,yy=b1-(b1-b2)*(k+.5)/5-90*(1-t);g+=`<circle cx="${xx}" cy="${yy}" r="${18*(1-t)+4}" fill="${['#e74c3c','#f39c12','#27ae60','#f1c40f'][k%4]}"/>`}
   g+=`<circle cx="${(x1+x2)/2}" cy="${y1+90*(1-t)+20}" r="${40*(1-t)+8}" fill="url(#glow)"/>`}}
 for(let i=0;i<7;i++){const x=R(380,700),s=R(.35,.7),y=vy+40+ (1-s)*-40+ s*260;g+=`<g transform="translate(${x},${y}) scale(${s})" fill="#241f1c" opacity=".85"><circle cy="-150" r="26"/><rect x="-28" y="-122" width="56" height="130" rx="20"/><rect x="-22" y="0" width="18" height="90"/><rect x="4" y="0" width="18" height="90"/></g>`}
 return g};
// ③ 과일 좌판 근접 (상자·가격표·뒤 흐린 불빛)
S.stall=()=>{let g=`<rect width="1080" height="1080" fill="#2a211b"/>`;
 for(let i=0;i<26;i++)g+=`<circle cx="${R(0,1080)}" cy="${R(0,420)}" r="${R(20,70)}" fill="${['#f7c873','#f08a4b','#fbe3a1','#e9b35f'][i%4]}" opacity="${R(.15,.45)}" filter="url(#blur10)"/>`;
 g+=`<rect x="0" y="430" width="1080" height="650" fill="#5b3b24"/>`;
 const fruits=[['#d63a2f','#b22a22'],['#f28c1d','#d9730e'],['#e9c23b','#cfa428'],['#7bb33a','#5d9026']];
 for(let r=0;r<2;r++)for(let c=0;c<3;c++){const x=40+c*350,y=470+r*300,f=fruits[(r*3+c)%4];
   g+=`<rect x="${x}" y="${y}" width="320" height="260" fill="url(#wood)" stroke="#6e4a2e" stroke-width="6"/>`;
   for(let k=0;k<24;k++){const fx=x+30+(k%6)*48+R(-6,6),fy=y+40+Math.floor(k/6)*52+R(-6,6);g+=`<circle cx="${fx}" cy="${fy}" r="30" fill="${f[0]}"/><circle cx="${fx-9}" cy="${fy-10}" r="8" fill="#fff" opacity=".35"/><circle cx="${fx+6}" cy="${fy+8}" r="22" fill="${f[1]}" opacity=".35"/>`}
   g+=`<g transform="translate(${x+200},${y-30}) rotate(${R(-8,8)})"><rect width="100" height="70" fill="#fffbe9"/><rect x="14" y="22" width="70" height="10" fill="#c0392b"/><rect x="14" y="42" width="50" height="8" fill="#555"/></g>`}
 return g};
// ④ 책상 위 급여명세서·계산기·커피
S.desk=()=>{let g=`<rect width="1080" height="1080" fill="url(#wood)"/><rect width="1080" height="1080" fill="#000" opacity=".12"/>`;
 g+=`<g transform="translate(150,140) rotate(-6)"><rect width="560" height="760" fill="#fbfbf8"/><rect x="40" y="50" width="260" height="26" fill="#2b3a55"/>`;
 for(let i=0;i<12;i++)g+=`<rect x="40" y="${130+i*44}" width="${i==5?480:R(300,480)}" height="14" fill="${i==5?'#f0a58c':'#dfe3e8'}"/>`;
 g+=`<rect x="30" y="345" width="500" height="44" fill="none" stroke="#e24a2c" stroke-width="6" rx="20"/></g>`;
 g+=`<g transform="translate(700,520) rotate(12)"><rect width="260" height="380" rx="26" fill="#2f3337"/><rect x="26" y="30" width="208" height="80" rx="8" fill="#b9c7b0"/>`;
 for(let r=0;r<5;r++)for(let c=0;c<4;c++)g+=`<rect x="${26+c*54}" y="${130+r*48}" width="44" height="38" rx="8" fill="${c==3?'#e67e22':'#50565c'}"/>`;g+=`</g>`;
 g+=`<g transform="translate(850,200)"><circle r="120" fill="#e9e4dc"/><circle r="96" fill="#5a3421"/><ellipse cx="-30" cy="-34" rx="30" ry="12" fill="#fff" opacity=".25"/><rect x="100" y="-28" width="70" height="56" rx="26" fill="none" stroke="#e9e4dc" stroke-width="18"/></g>`;
 g+=`<rect x="120" y="930" width="420" height="16" rx="8" fill="#1f3a5f" transform="rotate(-10 330 938)"/>`;
 return g};
// ⑤ 공원 산책로 (가로수·벤치·걷는 두 사람)
S.park=()=>{const vx=560,vy=500;let g=`<rect width="1080" height="1080" fill="url(#skyWarm)"/>`;
 g+=`<circle cx="760" cy="330" r="160" fill="url(#glow)"/>`;
 g+=`<rect x="0" y="${vy}" width="1080" height="${1080-vy}" fill="#a9a26e"/>`;
 g+=`<polygon points="${vx-20},${vy} ${vx+20},${vy} 860,1080 240,1080" fill="#d8c9a6"/>`;
 for(let side of [-1,1])for(let i=0;i<7;i++){const t=Math.pow(i/7,1.4),x=side<0?vx-60-(1-t)*560:vx+60+(1-t)*560,y=vy+(1-t)*420,s=1-t*.85;
   g+=`<rect x="${x-10*s}" y="${y-360*s}" width="${20*s}" height="${360*s}" fill="#5a4636"/>`;
   g+=`<g filter="url(#blur2)"><circle cx="${x}" cy="${y-380*s}" r="${130*s}" fill="${i%2?'#c98b3b':'#d9a441'}"/><circle cx="${x-70*s}" cy="${y-330*s}" r="${90*s}" fill="#b97a30"/><circle cx="${x+70*s}" cy="${y-320*s}" r="${90*s}" fill="#e0b25a"/></g>`}
 g+=`<g transform="translate(250,840)"><rect width="200" height="18" fill="#6b4a33"/><rect y="-50" width="200" height="14" fill="#6b4a33"/><rect x="14" y="18" width="12" height="50" fill="#3d3d3d"/><rect x="174" y="18" width="12" height="50" fill="#3d3d3d"/></g>`;
 [[560,760,1],[628,768,.95]].forEach(([x,y,s])=>{g+=`<g transform="translate(${x},${y}) scale(${s})" fill="#3b3430"><circle cy="-170" r="28"/><rect x="-32" y="-140" width="64" height="150" rx="24"/><rect x="-24" y="8" width="20" height="110"/><rect x="4" y="8" width="20" height="110"/></g>`});
 return g};
// ⑥ 아파트 단지 저녁 (불 켜진 창문)
S.apt=()=>{let g=`<rect width="1080" height="1080" fill="url(#skyDusk)"/>`;
 const B=[[40,260,300,'#38405e'],[330,180,260,'#2f3651'],[620,300,220,'#3a4263'],[860,220,240,'#333a57']];
 B.forEach(([x,y,w,c])=>{g+=`<rect x="${x}" y="${y}" width="${w}" height="${1080-y}" fill="${c}"/>`;
   for(let r=0;r<Math.floor((1080-y)/46);r++)for(let k=0;k<Math.floor(w/44);k++){const on=Math.random()<.45;g+=`<rect x="${x+14+k*44}" y="${y+18+r*46}" width="26" height="22" fill="${on?['#ffd98a','#ffe9b8','#f7c26b'][r%3]:'#262b40'}" opacity="${on?R(.75,1):.9}"/>`}});
 g+=`<rect x="0" y="960" width="1080" height="120" fill="#1f2233"/>`;
 [[180,900],[520,910],[880,900]].forEach(([x,y])=>{g+=`<rect x="${x}" y="${y-160}" width="8" height="180" fill="#151827"/><circle cx="${x+4}" cy="${y-164}" r="60" fill="url(#glow)"/><circle cx="${x+4}" cy="${y-164}" r="10" fill="#fff6d5"/>`});
 return g};
window.scene=n=>`<svg viewBox="0 0 1080 1080" xmlns="http://www.w3.org/2000/svg">${defs}${S[n]()}</svg>`;
window.grain=()=>`<svg viewBox="0 0 1080 1080" width="1080" height="1080"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/></filter><rect width="1080" height="1080" filter="url(#n)"/></svg>`;
})();
