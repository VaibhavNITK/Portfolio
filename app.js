(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const themeButton = document.querySelector('.theme-toggle');
  try {
    if (localStorage.getItem('va-theme') === 'dark') document.body.classList.add('dark');
  } catch (_) { /* Theme preference remains optional when storage is unavailable. */ }
  const syncThemeLabel = () => {
    const dark = document.body.classList.contains('dark');
    themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.querySelector('.theme-icon').textContent = dark ? '☼' : '◐';
  };
  syncThemeLabel();
  themeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    try { localStorage.setItem('va-theme', document.body.classList.contains('dark') ? 'dark' : 'light'); } catch (_) {}
    syncThemeLabel();
  });

  function seeded(seed) {
    let x = seed >>> 0;
    return () => { x = (x * 1664525 + 1013904223) >>> 0; return (x + 1) / 4294967297; };
  }
  function normal(rng) {
    const u = Math.max(rng(), 1e-12), v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function simulate(mu, sigma, horizon, seed) {
    const n = 100, dt = horizon / n, rng = seeded(seed), path = [100];
    let s = 100;
    for (let i = 1; i <= n; i++) {
      s *= Math.exp((mu - 0.5 * sigma * sigma) * dt + sigma * Math.sqrt(dt) * normal(rng));
      path.push(s);
    }
    const expected = Array.from({length:n + 1}, (_, i) => 100 * Math.exp(mu * dt * i));
    return {path, expected};
  }
  function drawChart(canvas, result) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width, h = rect.height, pad = {l:34,r:9,t:9,b:18};
    const values = [...result.path, ...result.expected];
    let lo = Math.min(...values), hi = Math.max(...values);
    const span = Math.max(hi - lo, 1); lo = Math.max(0, lo - span * .1); hi += span * .1;
    const x = i => pad.l + i / (result.path.length - 1) * (w - pad.l - pad.r);
    const y = v => pad.t + (hi - v) / (hi - lo) * (h - pad.t - pad.b);
    ctx.clearRect(0,0,w,h); ctx.font = '10px "DM Mono", monospace'; ctx.textBaseline='middle';
    ctx.strokeStyle='#ffffff14'; ctx.fillStyle='#8f9289'; ctx.lineWidth=1;
    for(let j=0;j<4;j++){const val=lo+(hi-lo)*j/3, py=y(val);ctx.beginPath();ctx.moveTo(pad.l,py);ctx.lineTo(w-pad.r,py);ctx.stroke();ctx.fillText(val.toFixed(0),2,py);}
    const line = (arr, color, width, dash=[]) => {ctx.beginPath();arr.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.setLineDash(dash);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();ctx.setLineDash([]);};
    line(result.expected,'#989b91',1.4,[4,4]); line(result.path,'#d5ff55',2);
    ctx.fillStyle='#8f9289';ctx.fillText('0',pad.l-2,h-5);ctx.fillText('T',w-pad.r-5,h-5);
  }
  let seed = 417;
  function updateGBM() {
    const mu = Number($('mu').value)/100, sigma=Number($('sigma').value)/100, horizon=Number($('horizon').value);
    $('muOut').value = `${Math.round(mu*100)}%`; $('sigmaOut').value=`${Math.round(sigma*100)}%`; $('horizonOut').value=`${horizon} ${horizon===1?'yr':'yrs'}`;
    drawChart($('gbmChart'),simulate(mu,sigma,horizon,seed));
  }
  ['mu','sigma','horizon'].forEach(id=>$(id).addEventListener('input',updateGBM));
  $('reroll').addEventListener('click',()=>{seed=(seed+7919)>>>0;updateGBM();});

  // Abramowitz–Stegun 7.1.26 approximation to the standard normal CDF.
  function normalCdf(x) {
    const a1=.319381530,a2=-.356563782,a3=1.781477937,a4=-1.821255978,a5=1.330274429;
    const k=1/(1+.2316419*Math.abs(x));
    const density=Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
    const tail=density*k*(a1+k*(a2+k*(a3+k*(a4+k*a5))));
    return x>=0?1-tail:tail;
  }
  function updateOption() {
    const S=Number($('spot').value),K=Number($('strike').value),sigma=Number($('vol').value)/100,T=Number($('time').value)/12,r=.04;
    $('spotOut').value=`$${S}`; $('strikeOut').value=`$${K}`; $('volOut').value=`${Math.round(sigma*100)}%`; $('timeOut').value=`${T.toFixed(1)} yr${T===1?'':'s'}`;
    const sqrtT=Math.sqrt(T),d1=(Math.log(S/K)+(r+.5*sigma*sigma)*T)/(sigma*sqrtT),d2=d1-sigma*sqrtT;
    const call=S*normalCdf(d1)-K*Math.exp(-r*T)*normalCdf(d2);
    $('callPrice').textContent=`$${call.toFixed(2)}`;
  }
  ['spot','strike','vol','time'].forEach(id=>$(id).addEventListener('input',updateOption));
  updateGBM(); updateOption();
  const redraw = new ResizeObserver(()=>updateGBM()); redraw.observe($('gbmChart'));

  // Decorative hero paths use the same geometric Brownian motion update.
  const heroPaths=$('heroPaths'), svgNS='http://www.w3.org/2000/svg';
  const heroRng=seeded(24012), colors=['#d5ff55','#9babb4','#c4b5a2','#8a9b65','#b37e71','#aab4a8'];
  for(let p=0;p<14;p++){
    let s=125+(p%5)*22; const points=[];
    for(let i=0;i<=60;i++){if(i>0)s*=Math.exp((.055-.5*.28*.28)/60+.28/Math.sqrt(60)*normal(heroRng));points.push(`${35+i*575/60},${Math.max(28,Math.min(370,355-s*1.15))}`);}
    const line=document.createElementNS(svgNS,'polyline');line.setAttribute('points',points.join(' '));line.setAttribute('fill','none');line.setAttribute('stroke',colors[p%colors.length]);line.setAttribute('stroke-width',p===4?'2.1':'1.1');line.setAttribute('opacity',p===4?'.92':'.45');heroPaths.appendChild(line);
  }
})();
