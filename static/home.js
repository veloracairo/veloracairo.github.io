(() => {
  const { s, wa, phone } = JSON.parse(document.getElementById('data').textContent), $ = q => document.querySelector(q);
  const rows = [...document.querySelectorAll('#rows li')], slots = [...document.querySelectorAll('.slots button')], stage = $('.stage'), go = $('#go');
  let pick = null, touched = false;
  const choose = i => { pick = i; go.textContent = s.confirm; slots.forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); };
  const clear = () => rows.forEach((r, i) => { if (!s.rows[i][1]) { r.className = 'free'; r.children[1].textContent = s.free; r.children[2].textContent = r.children[3].textContent = ''; } });
  const book = speak => {
    if (pick === null) { go.textContent = s.choose; return; }
    clear(); stage.classList.add('anim');
    const r = rows[pick]; r.className = 'new'; r.children[1].textContent = s.newp; r.children[2].textContent = s.svc; r.children[3].textContent = s.st;
    $('#at').textContent = `${s.at} ${s.rows[pick][0]}`; $('.pickv').hidden = true; $('.donev').hidden = false;
    if (speak) { $('#live').textContent = `${s.done}. ${s.at} ${s.rows[pick][0]}.`; $('#again').focus(); }
  };
  slots.forEach(b => b.onclick = () => { touched = true; choose(+b.dataset.i); });
  go.onclick = () => { touched = true; book(true); };
  $('#again').onclick = () => { touched = true; clear(); choose(null); $('.donev').hidden = true; $('.pickv').hidden = false; slots[0].focus(); $('#live').textContent = s.hint; };
  window.getState = () => ({ pick, done: !$('.donev').hidden });
  const st = window.carry && window.carry.state;
  if (st) { touched = true; if (st.pick !== null) { choose(st.pick); if (st.done) book(false); } }
  else if (matchMedia('(prefers-reduced-motion:reduce)').matches) { choose(3); book(false); }
  else new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect();
    const step = (t, f) => setTimeout(() => touched || f(), t);
    step(900, () => choose(3)); step(1900, () => go.classList.add('press')); setTimeout(() => go.classList.remove('press'), 2100); step(2100, () => book(false));
  }, { threshold: .35 }).observe($('.dev'));

  // The opening panels widen under the pointer or keyboard focus.
  const reel = [...document.querySelectorAll('.reel li')];
  reel.forEach(li => ['pointerenter', 'focusin'].forEach(n => li.addEventListener(n, () => reel.forEach(x => x.classList.toggle('on', x === li)))));
  // Project panels stack while scrolling, so bring one forward when the keyboard reaches it.
  const pans = [...document.querySelectorAll('.pan')], box = $('.pans');
  pans.forEach((p, i) => p.addEventListener('focusin', e => { if (getComputedStyle(p).position === 'sticky' && e.target.matches(':focus-visible')) scrollTo({ top: box.getBoundingClientRect().top + scrollY + i * p.offsetHeight, behavior: 'instant' }); }));

  const f = $('#form');
  f.onsubmit = e => {
    e.preventDefault(); const biz = f.biz.value.trim(), bad = !biz;
    $('#err').hidden = !bad; f.biz.setAttribute('aria-invalid', bad); if (bad) return f.biz.focus();
    const more = f.more.value.trim();
    const text = [wa.hi, `${wa.biz}: ${biz}`, `${wa.need}: ${wa.needs[+f.need.value]}`, more && `${wa.more}: ${more}`, wa.end].filter(Boolean).join('\n');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    $('#sent a').href = url; $('#sent').hidden = false; window.open(url, '_blank', 'noopener');
  };
})();
