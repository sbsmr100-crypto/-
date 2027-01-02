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
const robotHand=(x,y,k)=>`<g filter="url(#sh)" transform="translate(${x},${y}) scale(${k}) rotate(8)">${[[-72,-104,-10,1],[-26,-128,-3,1.1],[22,-124,4,1.06],[68,-98,11,.9]].map(([a,b,r,l])=>`<g transform="translate(${a},-50) rotate(${r}) scale(1,${l})"><rect x="-18" y="-64" width="36" height="66" rx="14" fill="#f4f6f8" stroke="#14213d" stroke-width="5"/><rect x="-16" y="-122" width="32" height="56" rx="14" fill="#f4f6f8" stroke="#14213d" stroke-width="5"/><circle cy="-64" r="10" fill="#ffd23f" stroke="#14213d" stroke-width="4"/></g>`).join('')}<g transform="translate(-92,40) rotate(-52)"><rect x="-18" y="-74" width="36" height="78" rx="15" fill="#f4f6f8" stroke="#14213d" stroke-width="5"/><circle cy="0" r="12" fill="#ffd23f" stroke="#14213d" stroke-width="4"/></g><rect x="-96" y="-54" width="190" height="160" rx="34" fill="#f4f6f8" stroke="#14213d" stroke-width="6"/><circle cy="24" r="36" fill="#14213d"/><circle cy="24" r="19" fill="#4cc9f0"/><rect x="-54" y="106" width="108" height="34" fill="#8d99ae" stroke="#14213d" stroke-width="5"/><rect x="-66" y="138" width="132" height="190" rx="16" fill="#f4f6f8" stroke="#14213d" stroke-width="6"/></g>`;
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
S.robot_chart=()=>{let g=`<rect width="${W}" height="${H}" fill="#dfe6ec"/>`;
 // 캔들 차트 출력물 + 로봇 손
 g+=`<g filter="url(#sh)" transform="translate(70,110) rotate(-4)"><rect width="520" height="400" rx="8" fill="#fff"/>${[90,160,230,300].map(y=>`<path d="M30 ${y}h460" stroke="#e6eaee" stroke-width="3"/>`).join('')}
  ${[[300,40,1],[285,34,1],[290,30,0],[262,46,1],[250,34,1],[256,30,0],[214,56,1],[190,44,1],[150,60,1],[112,56,1]].map(([y,h,u],i)=>`<path d="M${62+i*45} ${y-16}v${h+32}" stroke="${u?'#e23e34':'#2668c8'}" stroke-width="5"/><rect x="${48+i*45}" y="${y}" width="28" height="${h}" rx="3" fill="${u?'#e23e34':'#2668c8'}"/>`).join('')}</g>`;
 g+=robotHand(765,410,.9);
 return g};
S.robot_parts=()=>{let g=`<rect width="${W}" height="${H}" fill="#2c3e50"/>`;
 // 분해해 늘어놓은 로봇 부품
 const gear=(x,y,r,c)=>`<g filter="url(#sh)" transform="translate(${x},${y})">${Array.from({length:12},(_,i)=>`<rect x="-11" y="${-r-14}" width="22" height="30" rx="4" fill="${c}" transform="rotate(${i*30})"/>`).join('')}<circle r="${r}" fill="${c}"/><circle r="${r*.62}" fill="#2c3e50" opacity=".25"/><circle r="${r*.3}" fill="#2c3e50"/></g>`;
 g+=gear(150,390,74,'#ffd23f')+gear(300,250,48,'#ced4da')+gear(330,450,40,'#e9a23b');
 g+=robotHand(560,340,1);
 g+=`<g filter="url(#sh)" transform="translate(740,180) rotate(12)"><rect width="170" height="110" rx="20" fill="#ced4da"/><rect x="170" y="36" width="46" height="38" rx="6" fill="#8d99ae"/><rect x="24" y="22" width="122" height="12" rx="6" fill="#8d99ae"/><rect x="24" y="46" width="122" height="12" rx="6" fill="#8d99ae"/><rect x="24" y="70" width="122" height="12" rx="6" fill="#8d99ae"/></g>`;
 g+=`<g filter="url(#sh)" transform="translate(770,360) rotate(-8)"><rect width="150" height="130" rx="12" fill="#1f7a5c"/><rect x="45" y="35" width="60" height="60" rx="6" fill="#14213d"/>${[20,45,70,95].map(k=>`<rect x="10" y="${k}" width="24" height="9" fill="#ffd23f"/><rect x="116" y="${k}" width="24" height="9" fill="#ffd23f"/>`).join('')}</g>`;
 return g};
S.expo_pass=()=>{let g=`<rect width="${W}" height="${H}" fill="url(#oak)"/>`;
 // 전시회 목걸이 출입증 + 탁상시계(정오) + 탑승권
 g+=`<g filter="url(#sh)" transform="translate(350,150) rotate(-7)"><path d="M130 30 C60 -120 -120 -60 -60 90" fill="none" stroke="#e23e34" stroke-width="18"/><path d="M150 30 C220 -140 330 -80 300 20" fill="none" stroke="#e23e34" stroke-width="18"/><rect width="280" height="350" rx="20" fill="#fffdf5"/><rect width="280" height="96" rx="20" fill="#14213d"/><rect y="70" width="280" height="26" fill="#14213d"/><rect x="110" y="18" width="60" height="14" rx="7" fill="#fffdf5"/><circle cx="140" cy="170" r="46" fill="#c9d3dc"/><path d="M70 270 q70 -80 140 0z" fill="#c9d3dc"/><rect x="50" y="296" width="180" height="18" rx="9" fill="#ffd23f"/></g>`;
 g+=`<g filter="url(#sh)"><circle cx="810" cy="340" r="130" fill="#14213d"/><circle cx="810" cy="340" r="108" fill="#fffdf5"/>${Array.from({length:12},(_,i)=>`<rect x="806" y="242" width="8" height="${i%3?12:22}" fill="#14213d" transform="rotate(${i*30} 810 340)"/>`).join('')}<path d="M810 340V282" stroke="#14213d" stroke-width="13" stroke-linecap="round"/><path d="M810 340V262" stroke="#e23e34" stroke-width="6" stroke-linecap="round"/><circle cx="810" cy="340" r="11" fill="#14213d"/></g>`;
 g+=`<g filter="url(#sh)" transform="translate(50,300) rotate(9)"><rect width="270" height="150" rx="14" fill="#fff"/><rect width="270" height="40" rx="14" fill="#2668c8"/><rect y="26" width="270" height="14" fill="#2668c8"/><path d="M196 44v102" stroke="#b8c0c8" stroke-width="4" stroke-dasharray="8 7"/><rect x="20" y="62" width="130" height="16" fill="#14213d"/><rect x="20" y="92" width="90" height="10" fill="#c9d3dc"/><rect x="20" y="114" width="110" height="10" fill="#c9d3dc"/><rect x="212" y="62" width="40" height="66" fill="#14213d"/></g>`;
 return g};
S.pill_chart=()=>{let g=`<rect width="${W}" height="${H}" fill="#d8ebe6"/>`;
 // 내려가는 차트 출력물 + 약병과 알약
 g+=`<g filter="url(#sh)" transform="translate(60,120) rotate(-4)"><rect width="520" height="390" rx="8" fill="#fff"/>${[90,160,230,300].map(y=>`<path d="M30 ${y}h460" stroke="#e6eaee" stroke-width="3"/>`).join('')}
  ${[[120,46,1],[96,40,1],[104,34,0],[130,50,0],[150,30,1],[168,54,0],[206,44,0],[222,28,1],[240,52,0],[278,46,0]].map(([y,h,u],i)=>`<path d="M${62+i*45} ${y-16}v${h+32}" stroke="${u?'#e23e34':'#2668c8'}" stroke-width="5"/><rect x="${48+i*45}" y="${y}" width="28" height="${h}" rx="3" fill="${u?'#e23e34':'#2668c8'}"/>`).join('')}</g>`;
 g+=`<g filter="url(#sh)" transform="translate(690,130) rotate(10)"><rect x="18" width="164" height="62" rx="12" fill="#fffdf5"/>${Array.from({length:9},(_,i)=>`<path d="M${34+i*16.5} 8v46" stroke="#d5dadf" stroke-width="4"/>`).join('')}<rect y="58" width="200" height="270" rx="26" fill="#e9852b"/><rect y="116" width="200" height="140" fill="#fffdf5"/><rect x="24" y="138" width="110" height="18" rx="6" fill="#14213d"/><rect x="24" y="172" width="150" height="11" rx="5" fill="#c9d3dc"/><rect x="24" y="196" width="130" height="11" rx="5" fill="#c9d3dc"/><rect x="24" y="220" width="90" height="11" rx="5" fill="#c9d3dc"/></g>`;
 g+=[[600,480,24],[900,500,-30],[930,330,60]].map(([x,y,r])=>`<g filter="url(#sh)" transform="translate(${x},${y}) rotate(${r})"><rect x="-52" y="-22" width="104" height="44" rx="22" fill="#fffdf5"/><path d="M0 -22h-30a22 22 0 0 0 0 44h30z" fill="#e23e34"/></g>`).join('');
 return g};
S.lab_bench=()=>{let g=`<rect width="${W}" height="${H}" fill="#2f5d62"/>`;
 // 시험관대·삼각플라스크·샬레
 g+=`<g filter="url(#sh)" transform="translate(70,150) rotate(-5)">${[['#e23e34',150],['#ffd23f',110],['#4cc9f0',170],['#8ac926',90]].map(([c,h],i)=>`<g transform="translate(${36+i*84},0)"><rect width="50" height="290" rx="25" fill="#eef5f4"/><path d="M5 ${285-h} h40 v${h-22} a20 20 0 0 1 -40 0z" fill="${c}"/><rect x="-6" y="-8" width="62" height="20" rx="8" fill="#fffdf5"/></g>`).join('')}<rect y="110" width="376" height="44" rx="10" fill="#c79c6e"/><rect y="230" width="376" height="44" rx="10" fill="#c79c6e"/></g>`;
 g+=`<g filter="url(#sh)" transform="translate(500,130) rotate(4)"><path d="M90 0h80v130l96 190q14 40 -30 40h-212q-44 0 -30 -40l96 -190z" fill="#eef5f4"/><path d="M52 210h156l52 108q10 34 -26 34h-208q-36 0 -26 -34z" fill="#ffd23f"/><rect x="78" y="-10" width="104" height="24" rx="10" fill="#fffdf5"/><circle cx="110" cy="280" r="15" fill="#fff" opacity=".6"/><circle cx="160" cy="250" r="9" fill="#fff" opacity=".6"/><circle cx="175" cy="305" r="12" fill="#fff" opacity=".6"/></g>`;
 g+=`<g filter="url(#sh)"><circle cx="880" cy="400" r="88" fill="#eef5f4"/><circle cx="880" cy="400" r="72" fill="#f7c8c3"/>${[[850,380,14],[890,420,18],[905,370,9],[860,430,8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e23e34"/>`).join('')}</g>`;
 return g};
S.deal_desk=()=>{let g=`<rect width="${W}" height="${H}" fill="url(#oak)"/>`;
 // 계약서와 만년필, 급락 그래프 메모, 주사기
 g+=`<g filter="url(#sh)" transform="translate(70,130) rotate(-5)"><rect width="330" height="410" rx="6" fill="#fffdf5"/><rect x="70" y="36" width="190" height="20" fill="#14213d"/>${[92,122,152,182,212,242].map((y,i)=>`<rect x="34" y="${y}" width="${i%3==2?180:262}" height="11" fill="#d5dadf"/>`).join('')}<path d="M40 340h110M190 340h110" stroke="#14213d" stroke-width="4"/><path d="M50 326q16 -40 30 -6t30 -12 30 4" fill="none" stroke="#2668c8" stroke-width="5"/><circle cx="244" cy="312" r="34" fill="none" stroke="#e23e34" stroke-width="7"/></g>`;
 g+=`<g filter="url(#sh)" transform="translate(470,170) rotate(5)"><rect width="330" height="310" fill="#fff3a8"/><path d="M34 200 L90 170 L140 184 L196 84 L236 250 L296 262" fill="none" stroke="#2668c8" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/><circle cx="196" cy="84" r="15" fill="#e23e34"/><path d="M34 282h262" stroke="#14213d" stroke-width="5"/></g>`;
 g+=`<g filter="url(#sh)" transform="translate(890,350) rotate(14)"><rect x="-30" y="-120" width="60" height="210" rx="10" fill="#eef5f4"/><rect x="-24" y="-10" width="48" height="94" fill="#4cc9f0"/>${[-90,-60,-30,0,30].map(y=>`<path d="M6 ${y}h22" stroke="#14213d" stroke-width="4"/>`).join('')}<rect x="-46" y="-132" width="92" height="16" rx="6" fill="#8d99ae"/><rect x="-10" y="-190" width="20" height="62" fill="#8d99ae"/><rect x="-34" y="-204" width="68" height="18" rx="8" fill="#8d99ae"/><path d="M0 90v80" stroke="#8d99ae" stroke-width="7"/></g>`;
 return g};
window.ntlScene=n=>`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${defs}${S[n]()}</svg>`;
})();
