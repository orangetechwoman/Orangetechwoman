// Contact page. Every pick and every word goes straight into the letter on the right; Send posts it, or opens the visitor's email app with the letter already written.
export default function (form) {
  const $ = (q) => form.querySelector(q), $$ = (q) => [...form.querySelectorAll(q)];
  const blank = {}, first = {};
  $$('[data-b]').forEach((b) => { blank[b.dataset.b] = b; first[b.dataset.b] = b.textContent; });
  const stamp = $('.lt-stamp'), stampPic = stamp.querySelector('img'), stampLogo = stamp.querySelector('svg');
  const note = document.getElementById('formNote');
  const list = (a) => (a.length < 2 ? a[0] || '' : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
  const put = (k, v) => { const b = blank[k]; b.textContent = v || first[k]; b.classList.toggle('on', !!v); };
  const now = (k) => Object.keys(blank).forEach((x) => blank[x].classList.toggle('now', x === k));

  const ticks = $$('.mk-i input');
  let last = '';
  const making = () => {
    const on = ticks.filter((t) => t.checked);
    form.elements.making.value = on.map((t) => t.value).join(', ');
    put('making', list(on.map((t) => t.dataset.say)));
    const pic = on.map((t) => t.dataset.pic).filter(Boolean).pop() || '';
    if (pic !== last) { last = pic; if (pic) stampPic.src = pic; stampPic.hidden = !pic; stampLogo.toggleAttribute('hidden', !!pic); stamp.classList.remove('pop'); void stamp.offsetWidth; stamp.classList.add('pop'); }
  };
  // the last thing picked is the one on the stamp
  ticks.forEach((t) => t.addEventListener('change', () => { if (t.checked) { ticks.splice(ticks.indexOf(t), 1); ticks.push(t); } making(); now('making'); }));

  const budgets = $$('[name=budget]'), curs = $$('[data-cur]');
  const budget = () => { const b = budgets.find((x) => x.checked); put('budget', b && (b.value === 'Not sure yet' ? 'not decided yet' : b.value.replace(/^Under/, 'under'))); };
  budgets.forEach((b) => b.addEventListener('change', () => { budget(); now('budget'); }));
  const money = (c) => {
    curs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.cur === c));
    budgets.forEach((b) => { b.value = c === '1' ? b.dataset.u : b.dataset.n; b.nextElementSibling.textContent = b.value; });
    budget();
  };
  curs.forEach((b) => b.addEventListener('click', () => money(b.dataset.cur)));
  let zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { /* keep naira */ }
  money(zone && zone !== 'Africa/Lagos' ? '1' : '0');

  // the calendar: pick the day it is needed, from today on
  const cal = $('.cal'), days = $('.cal-d'), flex = $('.cal-flex input'), today = new Date(); today.setHours(0, 0, 0, 0);
  let month = new Date(today.getFullYear(), today.getMonth(), 1), day = null;
  const say = (x) => x.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const when = () => {
    form.elements.when.value = [day && say(day), flex.checked && 'flexible'].filter(Boolean).join(', ');
    put('when', day ? `${flex.checked ? 'around' : 'by'} ${say(day)}` : flex.checked && 'on a flexible date');
  };
  const paint = () => {
    cal.querySelector('b').textContent = month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    cal.querySelector('.cal-prev').disabled = month <= today;
    days.textContent = '';
    const y = month.getFullYear(), m = month.getMonth(), lead = (month.getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate();
    for (let i = 1; i <= n; i++) {
      const x = new Date(y, m, i), b = document.createElement('button');
      b.type = 'button'; b.textContent = i; b.disabled = x < today; b.setAttribute('aria-label', say(x)); b.setAttribute('aria-pressed', !!day && +x === +day);
      if (+x === +today) b.className = 'today'; if (i === 1) b.style.gridColumnStart = lead + 1;
      b.addEventListener('click', () => { day = day && +x === +day ? null : x; days.querySelectorAll('button').forEach((o) => o.setAttribute('aria-pressed', o === b && !!day)); when(); now('when'); });
      days.append(b);
    }
  };
  const turn = (k) => { month = new Date(month.getFullYear(), month.getMonth() + k, 1); paint(); };
  $('.cal-prev').addEventListener('click', () => turn(-1)); $('.cal-next').addEventListener('click', () => turn(1)); flex.addEventListener('change', () => { when(); now('when'); }); paint();

  const typed = ['name', 'email', 'message'].map((k) => [k, form.elements[k]]);
  typed.forEach(([k, f]) => {
    f.addEventListener('input', () => { put(k, f.value.trim()); f.removeAttribute('aria-invalid'); note.textContent = ''; });
    f.addEventListener('focus', () => now(k)); f.addEventListener('blur', () => now(''));
  });
  making(); when(); typed.forEach(([k, f]) => put(k, f.value.trim())); // the browser may bring back what was typed before a refresh

  // tap a gap in the letter to jump to its question
  $$('[data-to]').forEach((b) => b.addEventListener('click', () => {
    const to = b.dataset.to, el = document.getElementById(to) || (to === 'making' ? $('.mk input') : to === 'when' ? $('.cal-d button:not(:disabled)') : $(`[name=${to}]`));
    el.focus({ preventScroll: true });
    (el.closest('.mk, .bf-f') || el).scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));

  const mail = document.querySelector('.reach .mail a').textContent.trim();
  const letter = () => {
    const v = (k) => (blank[k].classList.contains('on') ? blank[k].textContent : '');
    return [`Hi Orange,`, `I’m ${v('name')}${v('making') ? ` and we’re making ${v('making')}` : ''}.`, v('message'),
      [v('budget') && `The budget is ${v('budget')}.`, v('when') && `I need it ${v('when')}.`].filter(Boolean).join(' '), `Write me back at ${v('email')}.`].filter(Boolean).join('\n\n');
  };
  const wall = $('.bf'), done = $('.bf-done');
  const finish = (h, p) => {
    wall.classList.add('gone');
    setTimeout(() => { wall.classList.add('done'); done.hidden = false; done.querySelector('h2').textContent = h; done.querySelector('p').textContent = p; done.focus({ preventScroll: true }); done.scrollIntoView({ block: 'center' }); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 750);
  };
  const link = () => `mailto:${mail}?subject=${encodeURIComponent(`A project from ${form.elements.name.value.trim()}`)}&body=${encodeURIComponent(letter())}`;
  const byMail = () => {
    location.href = link();
    note.textContent = `Your email app should open with this letter in it. Press send there. If nothing opens, write to ${mail}.`;
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ok = { name: (v) => v, email: (v) => /^\S+@\S+\.\S+$/.test(v), message: (v) => v };
    const bad = ['message', 'name', 'email'].filter((k) => !ok[k](form.elements[k].value.trim()));
    typed.forEach(([k, f]) => (bad.includes(k) ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid')));
    if (bad.length) {
      const f = form.elements[bad[0]]; f.focus({ preventScroll: true }); f.scrollIntoView({ block: 'center', behavior: 'smooth' });
      note.textContent = `Almost! I still need ${list(bad.map((k) => ({ message: 'a line about the project', name: 'your name', email: 'an email I can reply to' }[k])))}.`;
      return;
    }
    if (!('live' in form.dataset)) return byMail();
    const send = $('.bf-send'); send.disabled = true; note.textContent = 'Sending…';
    try {
      const r = await fetch(form.getAttribute('action'), { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
      if (!r.ok) throw 0;
      note.textContent = ''; $('.bf-copy').href = link(); // a backup, in case the spam filter holds the form's message
      finish(`Got it, ${form.elements.name.value.trim()}!`, `I’ll reply to ${form.elements.email.value.trim()}. Want to be extra sure I see it? Email it too.`);
    } catch (x) { byMail(); }
    send.disabled = false;
  });
  $('.bf-again').addEventListener('click', () => { ticks.forEach((t) => (t.checked = false)); form.elements.message.value = ''; put('message', ''); making(); done.hidden = true; wall.classList.remove('done', 'gone'); form.scrollIntoView(); });

  const copy = document.querySelector('[data-copy]');
  copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(copy.dataset.copy); copy.textContent = 'Copied!'; setTimeout(() => (copy.textContent = 'Copy email'), 1800); } catch (e) { location.href = 'mailto:' + copy.dataset.copy; } });
}
