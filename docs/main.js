(() => {
  const T = JSON.parse(document.getElementById('t').textContent);
  const wa = text => `https://wa.me/${T.phone}?text=${encodeURIComponent(text)}`;
  const $ = s => document.querySelector(s);
  const shop = $('.shop'), input = $('#shop-name'), cta = $('#hero-wa');
  let kind = 'food';

  function name() { return input.value.trim().replace(/\s+/g, ' ').slice(0, 28); }
  function paint() {
    const n = name(), k = T.kinds[kind], shown = n || k.sample;
    const sign = $('.sign');
    sign.textContent = shown;
    sign.classList.toggle('long', shown.length > 13);
    $('.mini-top b').textContent = shown;
    $('.mini-main strong').textContent = k.head;
    $('.mini-main em').textContent = k.btn;
    $('.mini-main svg').innerHTML = document.getElementById('art-' + kind).innerHTML;
    $('.mini-list').replaceChildren(...k.items.map(t => Object.assign(document.createElement('li'), { textContent: t })));
    const m = $('.mini').style;
    [m.cssText] = [`--mbg:${k.c[0]};--mfg:${k.c[1]};--mac:${k.c[2]};--mbt:${k.c[3]}`];
    cta.href = wa(n ? T.msgNamed.replace('{n}', n).replace('{k}', k.label) : T.msg);
  }
  input.addEventListener('input', paint);
  document.querySelectorAll('[name=kind]').forEach(r => r.addEventListener('change', () => {
    kind = r.value;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return paint();
    shop.classList.remove('ready', 'rolling'); void shop.offsetWidth; shop.classList.add('rolling');
    setTimeout(paint, 380);
  }));

  // A link such as ?shop=NAME&type=salon opens the page with that sign already painted.
  const q = new URLSearchParams(location.search);
  if (q.get('shop')) input.value = q.get('shop').slice(0, 28);
  if (T.kinds[q.get('type')]) { kind = q.get('type'); $(`[name=kind][value=${kind}]`).checked = true; }
  paint();
  shop.classList.add('ready');

  const form = $('#brief');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const biz = form.biz, err = $('#biz-err');
    const bad = !biz.value.trim();
    err.hidden = !bad;
    biz.setAttribute('aria-invalid', bad);
    if (bad) return biz.focus();
    const text = [T.briefHi, `${T.briefBiz}: ${biz.value.trim()}`, `${T.briefNeed}: ${form.need.value}`, form.more.value.trim()].filter(Boolean).join('\n');
    const w = window.open(wa(text), '_blank', 'noopener');
    $('#sent').hidden = false;
    $('#sent a').href = wa(text);
  });

  const fl = $('.float');
  let past = false, atEnd = false;
  const set = () => { fl.classList.toggle('on', past && !atEnd); };
  new IntersectionObserver(([e]) => { past = !e.isIntersecting; set(); }).observe(cta);
  new IntersectionObserver(([e]) => { atEnd = e.isIntersecting; set(); }).observe($('.contact'));
})();
