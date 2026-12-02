const LEAD_ENDPOINT = 'https://lead-relay.leestygpt.workers.dev/lead/KXC9MYNAE9';
const BOT_LINK = 'https://t.me/trip_wire_super_bot?start=6355689a1fee';
const TG_LINK = 'https://t.me/+79066989215'; // резерв, если форма недоступна
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const safe = fn => { try { fn(); } catch (e) { console.error(e); } };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const goForm = svc => {
    const s = $('#svc');
    if (svc && s) { const o = [...s.options].find(x => x.text === svc); if (o) s.value = o.text; }
    scrollTo({ top: $('#form').getBoundingClientRect().top + scrollY - 64, behavior: reduce ? 'auto' : 'smooth' });
  };

  // sticky bar
  safe(() => {
    const bar = $('#bar');
    const f = () => bar.classList.toggle('show', scrollY > 30);
    addEventListener('scroll', f, { passive: true }); f();
  });

  // smooth anchors + service preselect
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const h = a.getAttribute('href'); if (h.length < 2) return;
    const t = $(h); if (!t) return;
    e.preventDefault();
    if (h === '#form') { goForm(a.dataset.svc); return; }
    scrollTo({ top: t.getBoundingClientRect().top + scrollY - 64, behavior: reduce ? 'auto' : 'smooth' });
  }));

  // hero: CRM column receives leads
  safe(() => {
    const list = $('#feedList'), cnt = $('#feedIn'); if (!list || reduce) return;
    const pool = [
      ['Поиск · /internet-magazin', 'Интернет-магазин'],
      ['Реклама · /vnedrenie-crm', 'Внедрение CRM'],
      ['Telegram · заявка', 'Поддержка CRM'],
      ['Поиск · /sayt-katalog', 'Сайт-каталог'],
      ['Соцсети · форма', 'Сайт-визитка'],
      ['Реклама · /landing', 'Лендинг под услугу'],
      ['Поиск · /korporativnyy-sayt', 'Корпоративный сайт']
    ];
    let i = 0, n = 3, timer;
    const add = () => {
      const [src, name] = pool[i++ % pool.length];
      const li = document.createElement('li'); li.className = 'lc is-new';
      const mk = (tag, cls, t) => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = t; return e; };
      li.append(mk('span', 'lc__src', src), mk('b', '', name), mk('span', 'lc__meta', 'ответственный назначен'));
      list.prepend(li);
      while (list.children.length > 4) list.lastElementChild.remove();
      cnt.textContent = ++n;
    };
    const start = () => { if (!timer) timer = setInterval(add, 2800); };
    const stop = () => { clearInterval(timer); timer = null; };
    new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? start() : stop())).observe($('#feed'));
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : null);
  });

  // pains: self-audit
  safe(() => {
    const boxes = $$('#audit input[type=checkbox]'), out = $('#auditN'), msg = $('#auditMsg'), btn = $('#auditBtn');
    const texts = [
      'Отметьте пункты, и покажем, с чего начать.',
      'Одна точка роста. Часто её закрывает одна посадочная или связка формы с CRM.',
      'Заявки уходят в нескольких местах. Начнём с того, что даст результат быстрее.',
      'Сайт работает против вас. Здесь нужен сайт со связкой с CRM, а не косметика.'
    ];
    const upd = () => {
      const k = boxes.filter(b => b.checked).length;
      out.textContent = k;
      msg.textContent = texts[k === 0 ? 0 : k <= 2 ? 1 : k <= 4 ? 2 : 3];
      btn.dataset.svc = k >= 5 ? 'Сайт со связкой с CRM' : 'Пока не знаю, нужна консультация';
    };
    boxes.forEach(b => b.addEventListener('change', upd)); upd();
  });

  // ===== scroll scene: path of one lead =====
  safe(() => {
    const sec = $('#path'), stage = $('#stage'); if (!sec || !stage) return;
    const wire = $('#wire'), steps = $$('#steps li'), card = $('#card'), dash = $('.win--dash', stage);
    const tName = $('#tName'), tPhone = $('#tPhone'), send = $('#tSend'), cSrc = $('#cSrc'), cOwn = $('#cOwn');
    const NAME = 'Ирина', PHONE = '+7 900 000-00-00';
    const svg = wire.ownerSVGElement, slot0 = $('.slot[data-col="0"]', stage);
    let len = 1, W = 600, H = 600, lastP = 0;
    const layout = () => {
      const s = stage.getBoundingClientRect(), b = send.getBoundingClientRect(), t = slot0.getBoundingClientRect();
      W = Math.max(1, s.width); H = Math.max(1, s.height);
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const x1 = b.left - s.left + b.width / 2, y1 = b.bottom - s.top, x2 = t.left - s.left, y2 = t.top - s.top + 16;
      wire.setAttribute('d', `M${x1} ${y1} C ${x1} ${y1 + (y2 - y1) * 1.2}, ${x2 - 50} ${y2}, ${x2} ${y2}`);
      len = wire.getTotalLength(); wire.style.setProperty('--len', len);
    };
    layout();
    addEventListener('resize', () => { layout(); apply(lastP); });
    document.fonts && document.fonts.ready.then(() => { layout(); apply(lastP); });
    const pulse = document.createElement('i'); pulse.className = 'pulse'; stage.append(pulse);
    let last = -1;
    const apply = p => {
      lastP = p;
      const a = clamp(p / 0.2);
      tName.textContent = NAME.slice(0, Math.round(a * 1.4 * NAME.length));
      tPhone.textContent = PHONE.slice(0, Math.round(clamp(a * 1.6 - .6) * PHONE.length));
      send.classList.toggle('pressed', p > 0.19);
      const w = clamp((p - 0.22) / 0.2);
      wire.style.setProperty('--off', len * (1 - w));
      const pt = wire.getPointAtLength(len * w);
      pulse.style.left = (pt.x / W * 100) + '%'; pulse.style.top = (pt.y / H * 100) + '%';
      pulse.style.opacity = w > 0 && w < 1 ? 1 : 0;
      card.classList.toggle('in', p > 0.42);
      cSrc.classList.toggle('in', p > 0.5);
      cOwn.classList.toggle('in', p > 0.56);
      card.style.setProperty('--col', p > 0.86 ? 2 : p > 0.64 ? 1 : 0);
      card.classList.toggle('won', p > 0.86);
      dash.classList.toggle('in', p > 0.7);
      const st = p < 0.21 ? 0 : p < 0.45 ? 1 : p < 0.68 ? 2 : 3;
      if (st !== last) { last = st; stage.dataset.step = st; steps.forEach((l, i) => l.classList.toggle('on', i === st)); }
    };
    if (reduce) { sec.classList.add('static'); apply(1); steps.forEach(l => l.classList.add('on')); return; }
    let tick = false;
    const upd = () => {
      tick = false;
      const r = sec.getBoundingClientRect();
      apply(clamp(-r.top / Math.max(1, r.height - innerHeight)));
    };
    const on = () => { if (!tick) { tick = true; requestAnimationFrame(upd); } };
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); upd();
  });

  // ===== price tabs =====
  safe(() => {
    const tabs = $$('.tab');
    const show = t => {
      tabs.forEach(x => {
        const on = x === t;
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        $('#' + x.getAttribute('aria-controls')).hidden = !on;
      });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t));
      t.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
        const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click();
      });
    });
  });

  // ===== bot button =====
  safe(() => { const b = $('#botBtn'); if (b && BOT_LINK) b.href = BOT_LINK; });

  // ===== form =====
  const form = $('#leadForm');
  form && form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]'), orig = btn.textContent, msg = $('#msg');
    const payload = {}; new FormData(form).forEach((v, k) => { payload[k] = v; });
    if (payload._gotcha) return;
    msg.textContent = '';
    if (!payload.name.trim() || !payload.contact.trim()) { msg.textContent = 'Укажите имя и телефон или Telegram.'; return; }
    if (!form.consent.checked) { msg.textContent = 'Отметьте согласие на обработку персональных данных.'; return; }
    payload.phone = payload.contact;
    payload.comment = 'Услуга: ' + payload.service + (payload.comment ? '. ' + payload.comment : '');
    delete payload.consent;
    const tgText = 'Заявка с сайта. Имя: ' + payload.name + '. Контакт: ' + payload.contact + '. ' + payload.comment;
    btn.disabled = true; btn.textContent = 'Отправляем...';
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const r = await fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctrl.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      msg.textContent = 'Заявка отправлена. Скоро свяжемся.'; form.reset();
    } catch (err) {
      console.warn(err);
      msg.textContent = 'Заявка не ушла автоматически. Напишите нам в Telegram: ';
      const a = document.createElement('a'); a.href = TG_LINK; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'открыть чат';
      msg.append(a, '. Текст заявки: «' + tgText + '»');
    } finally {
      clearTimeout(timer); btn.disabled = false; btn.textContent = orig;
    }
  });
})();
