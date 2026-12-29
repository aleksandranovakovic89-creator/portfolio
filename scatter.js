(() => {
  if (window.__sc) return; window.__sc = 1;
  const st = document.createElement('style'); st.textContent = '.scatter:not(.rdy){opacity:0}.scatter.rdy{opacity:1;transition:opacity .5s}@media (prefers-reduced-motion:reduce){.scatter.rdy{transition:none}}'; document.head.appendChild(st);
  const d0 = a => a[a.length - 1];
  const run = c => {
    if (c.__busy) return; c.__busy = 1;
    try {
      const W = c.clientWidth, els = [...c.querySelectorAll('[data-d],[data-len],[data-auto]')].filter(e => getComputedStyle(e).display !== 'none');
      if (!els.length || !W) return;
      if (W < (c.dataset.flow ? 780 : 640)) { c.classList.add('stk'); c.style.height = ''; els.forEach(e => { e.style.left = e.style.top = e.style.width = e.style.height = ''; }); return; }
      c.classList.remove('stk');
      let s = 41; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
      const G = +c.dataset.gap || 48, slack = +c.dataset.slack || 60, out = [];
      const sz = els.map(e => {
        if (e.dataset.d) return Math.min(+e.dataset.d, W * .56);
        const len = e.dataset.len ? +e.dataset.len : e.textContent.trim().length, mn = +e.dataset.min || 300;
        const inner = e.querySelector('.in') || e.firstElementChild;
        let d = Math.min(560, Math.max(mn, 1.7 * Math.sqrt(211 * len)));
        for (let k = 0; k < 16; k++) { e.style.width = e.style.height = d + 'px'; if (inner.offsetHeight <= d * .64 || d >= (c.dataset.flow ? 560 : 640)) break; d += 24; }
        return d;
      });
      if (c.dataset.flow) { let y = 0, last = null, side = 0, n = 0, pb = 0; const f = +c.dataset.flow || 1, J = [0, 26, -14, 34, -22, 18, -30, 22, -8], X = [.04, .1, 0, .13, .02, .09, .05, .12, 0]; els.forEach((e, i) => { const d = sz[i]; if (e.dataset.beside && last) { const x = last.left ? W - d - 6 - (n % 3) * 14 : 6 + (n % 3) * 14; e.style.left = Math.max(0, x).toFixed(0) + 'px'; e.style.top = Math.max(0, last.y + Math.max(0, last.d - d) / 2 + J[n % J.length]).toFixed(0) + 'px'; e.style.width = e.style.height = d.toFixed(0) + 'px'; pb = Math.max(0, last.y + Math.max(0, last.d - d) / 2 + J[n % J.length]) + d; return; } n++; y = Math.max(y, pb + 44); const left = side++ % 2 === 0, k = X[n % X.length], x = left ? (W - d) * k : (W - d) * (1 - k); e.style.left = x.toFixed(0) + 'px'; e.style.top = y.toFixed(0) + 'px'; e.style.width = e.style.height = d.toFixed(0) + 'px'; last = { x, y, d, left }; y += d * f; }); c.style.height = (y + 30) + 'px'; return; }
      let yF = 0, bot = 0;
      els.forEach((e, i) => {
        const d = sz[i]; let bx = 0, by = 1e9;
        if (e.dataset.pin) { bx = 0; by = 0; } else for (let k = 0; k < 40; k++) {
          const x = rnd() * Math.max(0, W - d); let y = Math.max(0, yF);
          for (const o of out) { const dx = x + d / 2 - o.cx, R = (d + o.d) / 2 + G; if (Math.abs(dx) < R) y = Math.max(y, o.cy + Math.sqrt(R * R - dx * dx) - d / 2); }
          if (y < by) { by = y; bx = x; }
        }
        out.push({ cx: bx + d / 2, cy: by + d / 2, d });
        e.style.left = bx.toFixed(0) + 'px'; e.style.top = by.toFixed(0) + 'px'; e.style.width = e.style.height = d.toFixed(0) + 'px';
        bot = Math.max(bot, by + d); yF = c.dataset.order ? by + rnd() * 50 : Math.max(yF, by - slack);
      });
      c.style.height = (bot + (c.dataset.tail !== undefined ? +c.dataset.tail : 40)) + 'px';
    } finally { c.__busy = 0; if (c.clientWidth && c.querySelector('[data-d],[data-len],[data-auto]')) requestAnimationFrame(() => c.classList.add('rdy')); }
  };
  const tick = () => document.querySelectorAll('.scatter').forEach(c => { const k = [...c.querySelectorAll('[data-d],[data-len],[data-auto]')].filter(e => getComputedStyle(e).display !== 'none').length + ':' + c.clientWidth; if (c.__k !== k) { c.__k = k; run(c); } });
  addEventListener('resize', () => document.querySelectorAll('.scatter').forEach(c => { c.__k = ''; }));
  setInterval(tick, 400); tick(); let q = 0; const fast = setInterval(() => { tick(); if (++q > 30) clearInterval(fast); }, 100);
})();
