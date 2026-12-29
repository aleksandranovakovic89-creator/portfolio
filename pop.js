(() => {
  if (window.__pop) return; window.__pop = 1;
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><defs><linearGradient id='n' x1='0' y1='1' x2='1' y2='0'><stop offset='0' stop-color='#9a9aa3'/><stop offset='.6' stop-color='#f3f3f6'/><stop offset='1' stop-color='#8b8b95'/></linearGradient><radialGradient id='h' cx='.35' cy='.3' r='.8'><stop offset='0' stop-color='#ffe3f0'/><stop offset='.45' stop-color='#fcb8d8'/><stop offset='1' stop-color='#d9609a'/></radialGradient></defs><path d='M18.5 13.5 L2 30.5' stroke='#1f1d2b' stroke-width='4' stroke-linecap='round' opacity='.25'/><path d='M18 13 L2 30' stroke='url(%23n)' stroke-width='2.4' stroke-linecap='round'/><circle cx='23.5' cy='8.5' r='7.2' fill='url(%23h)' stroke='#1f1d2b' stroke-width='1.4'/><ellipse cx='21' cy='5.8' rx='2.4' ry='1.6' fill='#fff' opacity='.85' transform='rotate(-40 21 5.8)'/></svg>";
  const st = document.createElement('style');
  st.textContent = '.pop,.pop *{cursor:url("data:image/svg+xml;utf8,' + svg.replace(/#/g, '%23') + '") 2 30,auto!important}.pop a{cursor:pointer!important}.pop:focus-visible{outline:3px solid #1f1d2b;outline-offset:4px}';
  document.head.appendChild(st);
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pop = e => {
    const el = e.target.closest && e.target.closest('.pop');
    if (!el || e.target.closest('a') || el.dataset.popped) return;
    el.dataset.popped = '1';
    const s = still(), par = el.offsetParent || el.parentElement, cx = el.offsetLeft + el.offsetWidth / 2, cy = el.offsetTop + el.offsetHeight / 2, R = el.offsetWidth / 2;
    if (!s) {
      const cols = ['#ffffff', '#fcb8d8', '#dcf76e', '#b8eefc', '#6a67f7'];
      for (let i = 0; i < 16; i++) {
        const a = Math.random() * 6.283, d = R * (.8 + Math.random() * .7), z = 6 + Math.random() * 12, p = document.createElement('i');
        p.style.cssText = 'position:absolute;z-index:6;pointer-events:none;border-radius:50%;left:' + (cx - z / 2) + 'px;top:' + (cy - z / 2) + 'px;width:' + z + 'px;height:' + z + 'px;background:' + cols[i % 5];
        par.appendChild(p);
        p.animate([{ transform: 'translate(' + Math.cos(a) * R * .8 + 'px,' + Math.sin(a) * R * .8 + 'px) scale(1)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d * 1.3 + 'px,' + Math.sin(a) * d * 1.3 + 'px) scale(.2)', opacity: 0 }], { duration: 450 + Math.random() * 350, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => p.remove();
      }
    }
    const pa = el.animate(s ? [{ opacity: 1 }, { opacity: 0 }] : [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.1)', opacity: 1, offset: .4 }, { transform: 'scale(1.22)', opacity: 0 }], { duration: s ? 120 : 220, fill: 'forwards' });
    el.style.pointerEvents = 'none';
    setTimeout(() => {
      pa.cancel(); el.style.pointerEvents = ''; delete el.dataset.popped;
      if (!s) el.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 550, easing: 'ease-out' });
    }, 7000);
  };
  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('.tm'); document.querySelectorAll('.tm.on').forEach(x => { if (x !== t) x.classList.remove('on'); }); if (t && !e.target.closest('a')) t.classList.toggle('on'); });
  document.addEventListener('click', pop);
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('tm')) { e.preventDefault(); e.target.classList.toggle('on'); } else if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('pop')) { e.preventDefault(); pop(e); } });
  if (!still()) { let q = 0; const par = () => { q = 0; const vh = innerHeight; document.querySelectorAll('[data-par]').forEach(e => { const r = e.parentElement.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return; e.style.transform = 'translateY(' + (((r.top + r.height / 2) - vh / 2) * -parseFloat(e.dataset.par)).toFixed(1) + 'px)'; }); }; const go = () => { if (!q) q = requestAnimationFrame(par); }; addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); setTimeout(go, 600); }
})();
