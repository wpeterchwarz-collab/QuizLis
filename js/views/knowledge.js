/* Wissen trainieren: Lerneinheiten (raten → lesen → abfragen → laut erklären) und Wiederholung */
import { esc, shuffle, DAY, fmtTime } from '../util.js';
import { srsUpdate, isDue, checkAnswer, isCorrect } from '../core.js';
import { TOPICS } from '../topics.js';
import { LESSONS, LESSON_DATE, lessonTopic, allUnits, unitById } from '../lessons.js';
import { DB, save, markStudied } from '../store.js';
import { $, $$, setView, go, topbar, bar, speakBtn, onCleanup, toast } from '../ui.js';
import { recorder } from '../recorder.js';
import { inputAttrs } from './common.js';

const TALK_GAPS = [1, 3, 7, 14]; // Tage bis zur nächsten Wiederholung der Sprechaufgabe
const fresh = () => ({ box: 0, due: 0, seen: false, ok: 0, bad: 0 });
const know = id => (DB.know[id] ||= fresh());
const done = u => !!DB.units[u.id]?.done;
const answers = x => [x.a, ...(x.alt || [])].join(' / ');

export function talkDue(u, now = Date.now()) {
  const t = DB.units[u.id]?.talks || [];
  if (!done(u) || !t.length || t.length > TALK_GAPS.length) return false;
  return now >= t[t.length - 1] + TALK_GAPS[t.length - 1] * DAY;
}
const dueQs = (units, now = Date.now()) => units.filter(done).flatMap(u => u.questions.filter(x => DB.know[x.id] && isDue(DB.know[x.id], now)));
export function knowledgeStatus(now = Date.now()) {
  const units = allUnits();
  return { questions: dueQs(units, now).length, talks: units.filter(u => talkDue(u, now)).length, started: units.some(done) };
}

/* ---------- Übersicht ---------- */
export function viewKnowledge(n) {
  const t = n && lessonTopic(n);
  if (!t) {
    return setView(`${topbar('Wissen trainieren', '#')}<main class="page">
      <p class="muted">Pro Unterthema: erst raten, dann kurz lesen, dann abfragen und laut erklären. Die Fragen kommen in wachsenden Abständen wieder.</p>
      <div class="set-list">${TOPICS.map(x => { const l = lessonTopic(x.n); return l
        ? `<a class="set-tile" href="#wissen/${x.n}"><div class="set-tile-title">${x.n} · ${esc(x.title)}</div><div class="set-tile-meta"><span class="pill">${l.units.filter(done).length}/${l.units.length} Einheiten</span></div></a>`
        : `<div class="set-tile faint"><div class="set-tile-title">${x.n} · ${esc(x.title)}</div><div class="set-tile-meta"><span class="pill">folgt</span></div></div>`; }).join('')}</div></main>`);
  }
  const dq = dueQs(t.units).length, tdue = t.units.filter(u => talkDue(u));
  const next = t.units.find(u => !done(u));
  setView(`${topbar(`Wissen · Topic ${t.topic}`, '#wissen')}<main class="page">
    <h1 lang="en">${esc(t.title)}</h1><p class="muted small">Inhalte und NEWS Stand ${LESSON_DATE}</p>
    ${dq ? `<a class="btn btn-primary btn-block" href="#quiz/${t.topic}">${dq} ${dq === 1 ? 'Frage' : 'Fragen'} wiederholen</a>` : ''}
    ${tdue.map(u => `<a class="btn btn-ghost btn-block" href="#talk/${u.id}">Sprechaufgabe: ${esc(u.title)}</a>`).join('')}
    ${next && !dq ? `<a class="btn btn-primary btn-block" href="#unit/${next.id}">Weiter: ${esc(next.title)}</a>` : ''}
    <div class="set-list" style="margin-top:16px">${t.units.map((u, i) => {
      const known = u.questions.filter(x => (DB.know[x.id]?.box || 0) >= 3).length;
      return `<div class="set-tile"><div class="set-tile-title">${i + 1}. <span lang="en">${esc(u.title)}</span></div>
        <div class="set-tile-meta">${done(u) ? `<span class="pill pill-ok">✓ gelernt</span><span class="pill">${known}/${u.questions.length} Fragen sitzen</span>` : '<span class="pill">neu</span>'}${u.news ? '<span class="pill pill-warn">NEWS</span>' : ''}</div>
        <div class="row-btns" style="margin-top:0">${done(u) ? `<a class="btn btn-ghost btn-sm" href="#unit/${u.id}/read">Nachlesen</a><a class="btn btn-ghost btn-sm" href="#talk/${u.id}">Sprechen</a>` : `<a class="btn btn-primary btn-sm" href="#unit/${u.id}">Starten</a>`}</div></div>`;
    }).join('')}</div>
    ${dq ? '' : `<a class="btn btn-ghost btn-block" href="#quiz/${t.topic}/extra">Extra-Runde Fragen</a>`}
  </main>`);
}

/* ---------- Bausteine ---------- */
const readBlock = u => `${u.text.map(p => `<div class="card topic-sec read-p"><p lang="en">${esc(p)}</p>${speakBtn(p, 'en')}</div>`).join('')}
  <div class="card topic-sec"><b>Beispiele, die du nennen kannst</b><ul lang="en">${u.examples.map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>
  ${(u.news || []).map(w => `<div class="news"><b>NEWS · ${esc(w.h)}</b><p lang="en">${esc(w.text)}</p></div>`).join('')}`;

const mcOpts = x => shuffle([x.a, ...x.opts]);
const mcHtml = (opts) => `<div class="mc-grid">${opts.map((o, k) => `<button class="mc-opt" data-act="mc" data-k="${k}" lang="en"><span class="mc-num">${k + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
const markMc = (opts, a, k) => $$('.mc-opt').forEach((b, j) => { b.disabled = true; b.classList.add(opts[j] === a ? 'correct' : (j === k ? 'wrong' : 'dim')); });

/* Laut erklären + Stichpunkte abhaken */
function speakTask(rec, { title, q: question, points, revealed, onReveal }) {
  return `<p class="muted small">${esc(title)}</p><div class="q-text md" lang="en">${esc(question)}</div>
    <p class="muted small">Antworte laut auf Englisch, etwa eine Minute. Danach vergleichst du mit den Stichpunkten.</p>
    <button class="btn btn-ghost btn-block" data-act="record">${rec.active ? '■ Aufnahme stoppen' : '● Mich aufnehmen (optional)'}</button>
    ${rec.url && !rec.active ? `<audio controls src="${rec.url}" class="player"></audio>` : ''}
    ${revealed ? `<div class="card form-card"><b>Hast du das genannt?</b>${points.map((p, i) => `<div class="switch-row"><label for="p${i}" lang="en">${esc(p)}</label><input type="checkbox" class="switch" id="p${i}"></div>`).join('')}</div>` : `<button class="btn btn-primary btn-block" data-act="${onReveal}">Stichpunkte zeigen</button>`}`;
}

/* ---------- Lerneinheit ---------- */
export function viewUnit(id, mode) {
  const u = unitById(id); if (!u) return go('wissen');
  const back = `#wissen/${u.topic}`;
  if (mode === 'read') return setView(`${topbar(u.title, back)}<main class="page"><h1 lang="en">${esc(u.title)}</h1>${readBlock(u)}</main>`);

  const rec = recorder(() => paint()); onCleanup(() => rec.dispose());
  const pre = u.questions.slice(0, 3);
  let step = 'pre', i = 0, opts = null, answered = -1;
  let queue = shuffle(u.questions), firstTry = new Set(), right = 0, w = 0, revealed = false;
  const STEPS = ['pre', 'read', 'quiz', 'why', 'done'];
  const pct = () => STEPS.indexOf(step) / (STEPS.length - 1) * 100;

  function paint() {
    let body = '';
    if (step === 'pre') {
      const x = pre[i]; opts ||= mcOpts(x);
      body = `<p class="muted small">Schritt 1 von 4 · Rate einfach – falsch raten hilft beim Lernen. (${i + 1}/${pre.length})</p>
        <div class="q-text md" lang="en">${esc(x.q)}</div>${mcHtml(opts)}<div id="fb"></div>`;
    } else if (step === 'read') {
      body = `<p class="muted small">Schritt 2 von 4 · Lies in Ruhe. Die Antworten auf die Ratefragen stehen hier.</p><h1 lang="en">${esc(u.title)}</h1>${readBlock(u)}
        <button class="btn btn-primary btn-block btn-lg" data-act="toQuiz">Weiter zu den Fragen</button>`;
    } else if (step === 'quiz') {
      const x = queue[0]; opts ||= mcOpts(x);
      body = `<p class="muted small">Schritt 3 von 4 · Noch ${queue.length} ${queue.length === 1 ? 'Frage' : 'Fragen'}${x.news ? ' · <b class="news-tag">NEWS</b>' : ''}</p>
        <div class="q-text md" lang="en">${esc(x.q)}</div>${mcHtml(opts)}<div id="fb"></div>`;
    } else if (step === 'why') {
      const x = u.why[w];
      body = `${speakTask(rec, { title: `Schritt 4 von 4 · Laut erklären (${w + 1}/${u.why.length})`, q: x.q, points: x.points, revealed, onReveal: 'reveal' })}
        ${revealed ? `<button class="btn btn-primary btn-block btn-lg" data-act="nextWhy">${w + 1 < u.why.length ? 'Nächste Frage' : 'Einheit abschließen'}</button>` : ''}`;
    } else {
      body = `<div class="celebrate" style="text-align:center">🎉</div><h1 style="text-align:center">Einheit geschafft</h1>
        <p style="text-align:center">${right} von ${u.questions.length} Fragen beim ersten Versuch richtig.</p>
        <p class="muted" style="text-align:center">Die Fragen kommen ab morgen zur Wiederholung. Die Sprechaufgabe kommt morgen das erste Mal wieder – dieselbe Aufgabe mehrmals zu üben macht dich sicherer.</p>
        <a class="btn btn-primary btn-block" href="${back}">Zur Übersicht</a>`;
    }
    setView(`${topbar(u.title, back, '', { close: true })}${bar(pct())}<main class="page">${body}</main>`, {
      mc: t => {
        if (answered >= 0) return;
        const k = +t.dataset.k; answered = k;
        const x = step === 'pre' ? pre[i] : queue[0], ok = opts[k] === x.a;
        markMc(opts, x.a, k);
        if (step === 'quiz' && !firstTry.has(x.id)) { firstTry.add(x.id); srsUpdate(know(x.id), ok); if (ok) right++; save(); }
        $('#fb').innerHTML = `<div class="fb ${ok ? 'fb-ok' : 'fb-bad'}"><div class="fb-title">${ok ? 'Richtig ✓' : (step === 'pre' ? 'Gut geraten ist halb gelernt' : 'Noch nicht – kommt gleich nochmal')}</div>
          ${ok ? '' : `<div lang="en">Answer: <b>${esc(x.a)}</b></div>`}<button class="btn btn-primary btn-block" data-act="next">Weiter</button></div>`;
        if (step === 'quiz' && !ok) queue.push(x);
      },
      next: () => {
        answered = -1; opts = null;
        if (step === 'pre') { if (++i >= pre.length) step = 'read'; }
        else { queue.shift(); if (!queue.length) step = 'why'; }
        paint(); window.scrollTo(0, 0);
      },
      toQuiz: () => { step = 'quiz'; paint(); window.scrollTo(0, 0); },
      record: () => rec.toggle(),
      reveal: () => { rec.stop(); revealed = true; paint(); },
      nextWhy: () => {
        revealed = false; rec.clear();
        if (++w < u.why.length) return paint();
        const now = Date.now();
        DB.units[u.id] = { done: now, talks: [now] };
        markStudied(u.questions.length); step = 'done'; paint();
      },
    });
  }
  paint();
}

/* ---------- Wiederholung: fällige Fragen, gemischt ---------- */
export function viewQuiz(scope, extra) {
  const t = scope !== 'mix' && lessonTopic(scope);
  const units = t ? t.units : allUnits();
  const back = t ? `#wissen/${t.topic}` : '#';
  const isExtra = extra === 'extra';
  let pool = isExtra ? shuffle(units.filter(done).flatMap(u => u.questions)).slice(0, 10) : shuffle(dueQs(units)).slice(0, 15);
  if (!pool.length) {
    return setView(`${topbar('Wiederholen', back)}<main class="page"><div class="empty card">${units.some(done)
      ? 'Heute ist nichts fällig. 👍<br><br><a class="btn btn-primary" href="' + `#quiz/${scope}/extra` + '">Extra-Runde</a>'
      : 'Starte zuerst eine Lerneinheit.<br><br><a class="btn btn-primary" href="#wissen">Zu den Lerneinheiten</a>'}</div></main>`);
  }
  const total = pool.length, queue = [...pool], first = new Set();
  let right = 0, opts = null, locked = false, snap = null;
  const mode = x => (!x.mcOnly && (DB.know[x.id]?.box || 0) >= 2) ? 'write' : 'mc';
  const count = (x, ok) => {
    if (first.has(x.id)) return; first.add(x.id);
    if (ok) right++;
    if (!isExtra) { snap = { ...know(x.id) }; srsUpdate(know(x.id), ok); save(); }
  };
  const feedback = (ok, x, note = '', wrote = false) => {
    $('#fb').innerHTML = `<div class="fb ${ok ? 'fb-ok' : 'fb-bad'}"><div class="fb-title">${ok ? 'Richtig ✓' : 'Noch nicht'}</div>${note}
      ${ok ? '' : `<div lang="en">Answer: <b>${esc(x.a)}</b></div>`}
      <div class="row-btns">${!ok && wrote && snap ? '<button class="btn btn-ghost btn-sm" data-act="override">Ich hatte recht</button>' : ''}<button class="btn btn-primary btn-sm" data-act="next">Weiter</button></div></div>`;
    if (!ok) queue.push(x);
  };
  function paint() {
    if (!queue.length) {
      markStudied(total);
      return setView(`${topbar('Wiederholen', back)}<main class="page"><div class="celebrate" style="text-align:center">✅</div>
        <h1 style="text-align:center">Runde geschafft</h1><p style="text-align:center">${right} von ${total} beim ersten Versuch richtig.</p>
        <a class="btn btn-primary btn-block" href="${back}">Fertig</a></main>`);
    }
    const x = queue[0], m = mode(x); opts = m === 'mc' ? mcOpts(x) : null; locked = false; snap = null;
    const unit = allUnits().find(u => u.questions.includes(x));
    setView(`${topbar(`Wiederholen · ${first.size}/${total}`, back, '', { close: true })}${bar(first.size / total * 100)}<main class="page">
      <p class="muted small" lang="en">${esc(unit.title)}${x.news ? ' · <b class="news-tag">NEWS</b>' : ''}</p>
      <div class="q-text md" lang="en">${esc(x.q)}</div>
      ${m === 'mc' ? mcHtml(opts) : `<form id="wf"><input id="wi" class="write-input" type="text" placeholder="Antwort auf Englisch" ${inputAttrs} lang="en"><div class="row-btns"><button type="button" class="btn btn-ghost btn-sm" data-act="dunno">Weiß nicht</button><button class="btn btn-primary btn-sm">Prüfen</button></div></form>`}
      <div id="fb"></div></main>`, {
      mc: el => { if (locked) return; locked = true; const k = +el.dataset.k, ok = opts[k] === x.a; markMc(opts, x.a, k); count(x, ok); feedback(ok, x); },
      dunno: () => { if (locked) return; locked = true; $('#wi').readOnly = true; count(x, false); feedback(false, x); },
      override: () => { if (snap) { Object.assign(know(x.id), snap); srsUpdate(know(x.id), true); save(); right++; queue.pop(); } toast('Als richtig gezählt'); queue.shift(); paint(); },
      next: () => { queue.shift(); paint(); window.scrollTo(0, 0); },
    });
    $('#wf')?.addEventListener('submit', e => {
      e.preventDefault(); if (locked) return;
      const v = $('#wi').value; if (!v.trim()) return;
      locked = true; $('#wi').readOnly = true;
      const r = checkAnswer(v, answers(x), 'en');
      const ok = isCorrect(r) || r === 'typo' || r === 'article';
      count(x, ok); feedback(ok, x, r === 'typo' ? `<div>Kleiner Tippfehler – richtig: <b lang="en">${esc(x.a)}</b></div>` : '', true);
    });
    $('#wi')?.focus();
  }
  paint();
}

/* ---------- Sprechaufgabe wiederholen ---------- */
export function viewTalk(id) {
  const u = unitById(id); if (!u) return go('wissen');
  const back = `#wissen/${u.topic}`;
  const rec = recorder(() => paint()); onCleanup(() => rec.dispose());
  let revealed = false, start = 0, timer = 0;
  onCleanup(() => clearInterval(timer));
  const tick = () => { const el = $('#clock'); if (!el) return; const left = start + 120000 - Date.now(); el.textContent = fmtTime(Math.max(0, left)); el.classList.toggle('over', left <= 0); };
  function paint() {
    const n = (DB.units[u.id]?.talks || []).length;
    setView(`${topbar('Sprechaufgabe', back, '', { close: true })}<main class="page">
      ${start ? '<div class="clock" id="clock"></div>' : ''}
      ${speakTask(rec, { title: `${u.title} · ${n}. Wiederholung`, q: u.task.q, points: u.task.points, revealed, onReveal: 'reveal' })}
      ${!start && !revealed ? '<button class="btn btn-ghost btn-block" data-act="go">2-Minuten-Uhr starten</button>' : ''}
      <details class="card topic-sec"><summary>Spickzettel: Text der Einheit</summary>${readBlock(u)}</details>
      ${revealed ? '<button class="btn btn-primary btn-block btn-lg" data-act="save">Fertig</button>' : ''}</main>`, {
      go: () => { start = Date.now(); clearInterval(timer); timer = setInterval(tick, 250); paint(); tick(); },
      record: () => { if (!start) { start = Date.now(); clearInterval(timer); timer = setInterval(tick, 250); } rec.toggle(); },
      reveal: () => { rec.stop(); clearInterval(timer); revealed = true; paint(); },
      save: () => {
        const e = DB.units[u.id] ||= { done: Date.now(), talks: [] };
        e.talks.push(Date.now()); save(); markStudied(1);
        const nxt = TALK_GAPS[e.talks.length - 1];
        toast(nxt ? `Gut! Diese Aufgabe kommt in ${nxt} ${nxt === 1 ? 'Tag' : 'Tagen'} wieder.` : 'Gut! Diese Aufgabe sitzt jetzt.');
        go(back.slice(1));
      },
    });
    tick();
  }
  paint();
}
