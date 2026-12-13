// 캡처 요소(data-out) 우측 하단에 워터마크(기본 @NTL). bg*.png(배경 소스)는 제외.
// 문구 변경: <body data-wm-text="컨중"> 또는 요소별 data-wm-text.
document.querySelectorAll('[data-out]').forEach(el=>{
  if(/^bg\d/.test(el.dataset.out)) return;
  if(getComputedStyle(el).position==='static') el.style.position='relative';
  const m=getComputedStyle(el).backgroundColor.match(/\d+/g)||[255,255,255];
  const opaque=m.length<4||+m[3]>0;  // 투명 배경(SVG로 칠한 캔버스)은 data-wm으로 지정
  const light=el.dataset.wm==='dark'||(opaque&&(0.299*m[0]+0.587*m[1]+0.114*m[2])>150);
  const txt=el.dataset.wmText||document.body.dataset.wmText||'@NTL';
  el.insertAdjacentHTML('beforeend','<div class="wm"'+(light?' style="color:rgba(17,17,17,.75);text-shadow:none"':'')+'>'+txt+'</div>');
});
