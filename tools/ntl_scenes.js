// NTL 틀 사진 창(992×600)에 넣는 납작 놓기(flat-lay) 일러스트. scene(이름) → SVG 문자열
(function(){
let seed=11;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};const R=(a,b)=>a+rnd()*(b-a);
const W=992,H=600;
const defs=`<defs>
 <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="6" dy="10" stdDeviation="8" flood-color="#000" flood-opacity=".28"/></filter>
 <pattern id="linen" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#efe8dc"/><path d="M0 6h12M6 0v12" stroke="#e3dacb" stroke-width="1"/></pattern>
 <pattern id="oak" width="992" height="50" patternUnits="userSpaceOnUse"><rect width="992" height="50" fill="#c79c6e"/><path d="M0 18 Q250 8 500 20 T992 16" stroke="#b5885a" stroke-width="3" fill="none"/><path d="M0 40 Q300 46 620 36 T992 42" stroke="#d6ae85" stroke-width="2" fill="none"/></pattern>
 <pattern id="slate" width="992" height="600" patternUnits="userSpaceOnUse"><rect width="992" height="600" fill="#2c3e50"/></pattern>
 <linearGradient id="card1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2bb673"/><stop offset="1" stop-color="#128a8a"/></linearGradient>
 <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#d4a017"/></linearGradient>
</defs>`;
const coin=(x,y,r=34)=>`<g filter="url(#sh)"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gold)"/><circle cx="${x}" cy="${y}" r="${r*.72}" fill="none" stroke="#c48f10" stroke-width="4"/></g>`;
const S={};
S.card_basket=()=>{let g=`<rect width="${W}" height="${H}" fill="url(#linen)"/>`;
 // 장바구니(천 가방)
 g+=`<g filter="url(#sh)" transform="translate(560,120) rotate(8)"><path d="M0 60 h320 l-30 360 h-260 z" fill="#d9c7a7"/><path d="M80 60 q80 -110 160 0" fill="none" stroke="#b89d72" stroke-width="18"/>
  <rect x="60" y="20" width="26" height="120" rx="10" fill="#4caf50" transform="rotate(-12 73 80)"/><rect x="100" y="0" width="26" height="140" rx="10" fill="#66bb6a" transform="rotate(-4 113 70)"/>
  <circle cx="210" cy="70" r="46" fill="#e53935"/><circle cx="260" cy="95" r="40" fill="#f57c00"/><circle cx="196" cy="56" r="10" fill="#fff" opacity=".35"/></g>`;
 // 선불카드(일반 디자인)
 g+=`<g filter="url(#sh)" transform="translate(110,210) rotate(-10)"><rect width="380" height="240" rx="22" fill="url(#card1)"/><rect x="34" y="70" width="64" height="48" rx="8" fill="#f4d35e"/><path d="M34 94h64M66 70v48" stroke="#c9a227" stroke-width="3"/>
  <circle cx="320" cy="60" r="26" fill="#fff" opacity=".35"/><circle cx="300" cy="60" r="26" fill="#fff" opacity=".25"/><rect x="34" y="170" width="200" height="14" rx="7" fill="#fff" opacity=".7"/><rect x="34" y="196" width="120" height="12" rx="6" fill="#fff" opacity=".5"/></g>`;
 // 영수증
 g+=`<g filter="url(#sh)" transform="translate(70,40) rotate(6)"><path d="M0 0h170v190l-14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10 -14 -10 -14 10z" fill="#fff"/>${[30,56,82,108,134].map(y=>`<rect x="20" y="${y}" width="${R(80,130)}" height="9" fill="#cfcfcf"/>`).join('')}</g>`;
 g+=coin(470,520,30)+coin(520,500,26);
 return g};
S.map_pins=()=>{let g=`<rect width="${W}" height="${H}" fill="#e8f1f2"/>`;
 // 지역 블록 지도(추상)
 const cols=13,rows=7,on=new Set(['2,1','9,1','4,2','11,3','6,3','1,4','8,5','3,5','10,5','5,6']);
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){if((r==0&&c<2)||(r==6&&c>10)||(r<2&&c>11))continue;const x=40+c*70+(r%2)*20,y=40+r*76,k=`${c},${r}`;
   g+=`<rect x="${x}" y="${y}" width="60" height="64" rx="14" fill="${on.has(k)?'#ffd23f':'#c9d6d8'}" ${on.has(k)?'filter="url(#sh)"':''}/>`;
   if(on.has(k))g+=`<g transform="translate(${x+30},${y+10})" filter="url(#sh)"><path d="M0 0 c-22 0 -30 -18 -30 -30 a30 30 0 0 1 60 0 c0 12 -8 30 -30 30z" fill="#e63946"/><circle cy="-30" r="11" fill="#fff"/></g>`}
 return g};
S.cal_envelope=()=>{let g=`<rect width="${W}" height="${H}" fill="url(#oak)"/>`;
 g+=`<g filter="url(#sh)" transform="translate(90,60) rotate(-5)"><rect width="420" height="470" rx="10" fill="#fff"/><rect width="420" height="90" rx="10" fill="#14213d"/><rect y="70" width="420" height="20" fill="#14213d"/>
  ${Array.from({length:30},(_,i)=>`<rect x="${26+(i%7)*56}" y="${112+Math.floor(i/7)*68}" width="42" height="42" rx="6" fill="#eef0f3"/>`).join('')}
  <circle cx="${26+4*56+21}" cy="${112+1*68+21}" r="34" fill="none" stroke="#e63946" stroke-width="6"/><circle cx="${26+6*56+21}" cy="${112+2*68+21}" r="34" fill="none" stroke="#e63946" stroke-width="6"/></g>`;
 g+=`<g filter="url(#sh)" transform="translate(560,170) rotate(9)"><rect width="300" height="200" rx="12" fill="#d62828"/><path d="M0 0 l150 110 l150 -110" fill="#b71c1c"/><circle cx="150" cy="110" r="26" fill="#ffd23f"/></g>`;
 g+=coin(620,470)+coin(690,500,30)+coin(760,455,32);
 return g};
S.payslip=()=>{let g=`<rect width="${W}" height="${H}" fill="#dfe6ec"/>`;
 g+=`<g filter="url(#sh)" transform="translate(120,40) rotate(-4)"><rect width="470" height="560" fill="#fff"/><rect x="34" y="40" width="210" height="24" fill="#14213d"/>
  ${Array.from({length:10},(_,i)=>`<rect x="34" y="${110+i*40}" width="${i==4?400:R(240,400)}" height="12" fill="${i==4?'#f4a261':'#e1e6ea'}"/>`).join('')}
  <rect x="22" y="262" width="430" height="40" rx="20" fill="none" stroke="#e63946" stroke-width="6"/></g>`;
 g+=`<g filter="url(#sh)" transform="translate(640,300) rotate(16)"><rect width="230" height="330" rx="24" fill="#2b2d42"/><rect x="24" y="26" width="182" height="70" rx="8" fill="#b7c9a8"/>${Array.from({length:16},(_,i)=>`<rect x="${24+(i%4)*48}" y="${116+Math.floor(i/4)*50}" width="38" height="38" rx="8" fill="${i%4==3?'#f77f00':'#4a4e69'}"/>`).join('')}</g>`;
 g+=`<g filter="url(#sh)"><circle cx="800" cy="150" r="70" fill="none" stroke="#14213d" stroke-width="10"/><circle cx="650" cy="150" r="70" fill="none" stroke="#14213d" stroke-width="10"/><path d="M720 150h10" stroke="#14213d" stroke-width="10"/></g>`;
 return g};
S.coin_stairs=()=>{let g=`<rect width="${W}" height="${H}" fill="#14213d"/>`;
 const rates=[9,9.5,10,10.5,11,11.5,12,12.5,13];
 rates.forEach((r,i)=>{const n=Math.round((r-8)*2),x=70+i*100;for(let k=0;k<n;k++){const y=540-k*24;g+=`<ellipse cx="${x}" cy="${y}" rx="40" ry="14" fill="${i==2?'#ffd23f':'#e0b03a'}" stroke="#a87b0b" stroke-width="3"/>`}
   if(i==2)g+=`<path d="M${x} ${540-n*24-40} v-40" stroke="#ffd23f" stroke-width="8"/><polygon points="${x-16},${540-n*24-76} ${x+16},${540-n*24-76} ${x},${540-n*24-100}" fill="#ffd23f"/>`});
 g+=`<path d="M40 560 h912" stroke="#3a4a6b" stroke-width="4"/>`;
 return g};
S.dogtag_book=()=>{let g=`<rect width="${W}" height="${H}" fill="#e9eddc"/>`;
 g+=`<g filter="url(#sh)" transform="translate(520,90) rotate(8)"><rect width="360" height="440" rx="14" fill="#1d4e89"/><rect x="26" y="30" width="200" height="22" rx="6" fill="#ffd23f"/><rect x="26" y="70" width="140" height="14" rx="6" fill="#8fb3dd"/><rect x="300" y="0" width="20" height="440" fill="#173f70"/></g>`;
 g+=`<path d="M120 60 Q260 220 330 300" fill="none" stroke="#8d99ae" stroke-width="6" stroke-dasharray="2 10" stroke-linecap="round"/>`;
 g+=`<g filter="url(#sh)" transform="translate(220,260) rotate(-16)"><rect width="250" height="150" rx="44" fill="#b8c0c8" stroke="#6c757d" stroke-width="6"/><circle cx="36" cy="75" r="13" fill="#e9eddc" stroke="#6c757d" stroke-width="4"/>${[44,70,96].map(y=>`<rect x="76" y="${y}" width="${R(110,140)}" height="12" rx="4" fill="#6c757d"/>`).join('')}</g>`;
 g+=`<g filter="url(#sh)" transform="translate(150,360) rotate(10)"><rect width="250" height="150" rx="44" fill="#ced4da" stroke="#6c757d" stroke-width="6"/><circle cx="36" cy="75" r="13" fill="#e9eddc" stroke="#6c757d" stroke-width="4"/>${[50,80].map(y=>`<rect x="76" y="${y}" width="${R(100,140)}" height="12" rx="4" fill="#6c757d"/>`).join('')}</g>`;
 return g};
window.ntlScene=n=>`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${defs}${S[n]()}</svg>`;
})();
