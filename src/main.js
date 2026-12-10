import './css/styles.css';

{
  const prog = document.getElementById('prog');
  const onScroll = () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); prog.style.width = (p * 100) + '%'; };
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  const menu = document.getElementById('menu'), links = document.getElementById('links');
  menu.addEventListener('click', () => { const o = links.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); menu.setAttribute('aria-expanded', false); } });

  const rail = document.getElementById('rail');
  const slides = [...rail.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('#dots i')];
  let cur = 0;
  const go = i => { cur = (i + slides.length) % slides.length; slides[cur].scrollIntoView({behavior:'smooth', block:'nearest', inline:'center'}); };
  const mark = () => {
    const mid = rail.getBoundingClientRect().left + rail.clientWidth / 2;
    let best = 0, bd = Infinity;
    slides.forEach((s, i) => { const r = s.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
    cur = best;
    slides.forEach((s, i) => s.classList.toggle('on', i === best));
    dots.forEach((d, i) => d.classList.toggle('on', i === best));
  };
  rail.addEventListener('scroll', () => requestAnimationFrame(mark), {passive:true});
  document.getElementById('prev').addEventListener('click', () => go(cur - 1));
  document.getElementById('next').addEventListener('click', () => go(cur + 1));
  rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } });
  const ro = new ResizeObserver(mark); ro.observe(rail); mark();

  const c = document.getElementById('copy');
  c.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(c.dataset.v); c.textContent = '✓ Email copied'; }
    catch (e) { c.textContent = 'tshidishomaditsi@gmail.com'; }
    setTimeout(() => { c.textContent = '✉ Copy my email'; }, 2000);
  });
}
