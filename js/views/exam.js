/* Englisch-Kommunikationsprüfung: Themenkarten, Monolog- und Dialog-Trainer */
import { esc, fmtTime, shuffle } from '../util.js';
import { TOPICS, PHRASES, NEWS_DATE, topicByN } from '../topics.js';
import { lessonTopic } from '../lessons.js';
import { $, $$, setView, go, topbar, toast, speak, speakBtn, onCleanup, stopSpeech } from '../ui.js';

const MODES = { topic: 'Themenkarten', monolog: 'Monolog-Trainer', dialog: 'Dialog-Trainer' };

function chooser(mode) {
  setView(`${topbar(MODES[mode], '#')}
    <main class="page"><div class="set-list">${TOPICS.map(t => `<a class="set-tile" href="#${mode}/${t.n}">
      <div class="set-tile-title">${t.n} · ${esc(t.title)}</div>
      <div class="set-tile-meta">${mode === 'topic'
    ? (t.card.length ? `<span class="pill">${t.card.length} Abschnitte</span>${t.card.some(x => x.news) ? '<span class="pill pill-warn">NEWS</span>' : ''}` : '<span class="pill">Karte folgt</span>')
    : mode === 'dialog' ? `<span class="pill">${t.debates.length} ${t.debates.length === 1 ? 'Frage' : 'Fragen'}</span>` : '<span class="pill">Zitat + Cartoon-Idee</span>'}</div></a>`).join('')}</div></main>`);
}

export function viewTopic(n) {
  const t = topicByN(n); if (!t) return chooser('topic');
  const section = x => `<div class="card topic-sec"><h2 lang="en">${esc(x.h)}</h2>
    <ul lang="en">${x.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    ${(x.news || []).map(w => `<div class="news"><b>NEWS · ${esc(w.h)}</b><p lang="en">${esc(w.text)}</p><a href="${esc(w.url)}" target="_blank" rel="noopener">Quelle</a></div>`).join('')}
    ${x.ask ? `<p lang="en"><b>Discussion:</b> ${esc(x.ask)}</p>` : ''}
    ${x.words ? `<p class="muted small" lang="en"><b>Words:</b> ${esc(x.words)}</p>` : ''}</div>`;
  setView(`${topbar(`Topic ${t.n}`, '#topic')}
    <main class="page"><h1 lang="en">${esc(t.title)}</h1>
      ${t.card.length ? `<p class="muted small">NEWS Stand ${NEWS_DATE}</p>${t.card.map(section).join('')}` : '<div class="empty card">Die Themenkarte folgt. Monolog und Dialog kannst du schon üben.</div>'}
      <h2>Diskussionsfragen</h2>
      ${t.debates.map(d => `<div class="card topic-sec" lang="en"><b>${esc(d.q)}</b><div class="pro-con"><div><b>Pro</b><ul>${d.pro.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div><div><b>Contra</b><ul>${d.con.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div></div></div>`).join('')}
      ${lessonTopic(t.n) ? `<a class="btn btn-primary btn-block" href="#wissen/${t.n}">Wissen trainieren</a>` : ''}
      <a class="btn btn-primary btn-block" href="#monolog/${t.n}">Monolog üben</a>
      <a class="btn btn-ghost btn-block" href="#dialog/${t.n}">Dialog üben</a>
    </main>`);
}

/* Countdown, der auch nach Wechsel in eine andere App richtig weiterläuft */
function countdown(seconds, onEnd) {
  const end = Date.now() + seconds * 1000;
  let done = false;
  const tick = () => {
    const el = $('#clock'); if (!el) return;
    const left = Math.max(0, end - Date.now());
    el.textContent = fmtTime(left);
    el.classList.toggle('over', left === 0);
    if (left === 0 && !done) { done = true; clearInterval(id); onEnd?.(); }
  };
  const id = setInterval(tick, 250);
  onCleanup(() => clearInterval(id));
  tick();
  return () => clearInterval(id);
}
const phraseBox = list => `<details class="card topic-sec"><summary>Redemittel</summary><ul lang="en">${list.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details>`;

const STEPS = ['Describe the cartoon and the quotation', 'Analyse the message', 'Explain the problem and link it to the topic', 'Give your opinion with pros and cons'];
const SELF = ['Ich habe etwa 5 Minuten gesprochen', 'Beschreiben, analysieren, eigene Meinung waren dabei', 'Ich habe Pro und Contra genannt', 'Ich habe Themenwortschatz benutzt', 'Ich hatte einen klaren Schluss'];

export function viewMonolog(n) {
  const t = topicByN(n); if (!t) return chooser('monolog');
  let phase = 'task', notes = '', picture = '', audio = '', rec = null, stream = null, stop = null, gone = false;
  const releaseMic = () => { stream?.getTracks().forEach(x => x.stop()); stream = null; };
  onCleanup(() => {
    gone = true;
    try { if (rec && rec.state !== 'inactive') rec.stop(); } catch (e) { /* */ }
    releaseMic();
    [picture, audio].forEach(u => u && URL.revokeObjectURL(u));
  });

  const task = () => `<div class="card topic-sec" lang="en"><b>Quotation</b><p class="quote">“${esc(t.quote)}”</p>
    <b>Cartoon</b>${picture ? `<img class="cartoon" src="${picture}" alt="Gewähltes Bild">` : `<p>Imagine: ${esc(t.cartoon)}</p>`}</div>`;

  function paint() {
    stop?.(); stop = null;
    const notesBox = `<textarea id="notes" class="write-input notes" placeholder="Stichworte (wird nicht gespeichert)" lang="en">${esc(notes)}</textarea>`;
    let body;
    if (phase === 'task') body = `${task()}
      <label class="btn btn-ghost btn-block">Eigenen Cartoon wählen<input type="file" id="pic" accept="image/*" hidden></label>
      <button class="btn btn-primary btn-block btn-lg" data-act="prep">Vorbereitung starten (15 min)</button>
      <button class="btn btn-ghost btn-block" data-act="speakNow">Ohne Vorbereitung sprechen</button>${phraseBox(PHRASES.monologue)}`;
    else if (phase === 'prep') body = `<div class="clock" id="clock"></div>${task()}${notesBox}
      <button class="btn btn-primary btn-block btn-lg" data-act="speakNow">Jetzt sprechen (5 min)</button>${phraseBox(PHRASES.monologue)}`;
    else if (phase === 'speak') body = `<div class="clock" id="clock"></div>${task()}
      <ol class="card topic-sec steps" lang="en">${STEPS.map(x => `<li>${x}</li>`).join('')}</ol>${notesBox}
      <button class="btn btn-ghost btn-block" data-act="record">${rec ? '■ Aufnahme stoppen' : '● Mich aufnehmen'}</button>
      <button class="btn btn-primary btn-block btn-lg" data-act="finish">Fertig</button>`;
    else body = `<h2>Selbstcheck</h2>${audio ? `<audio controls src="${audio}" class="player"></audio><p class="muted small">Die Aufnahme wird nicht gespeichert.</p>` : ''}
      <div class="card form-card">${SELF.map((x, i) => `<div class="switch-row"><label for="c${i}">${x}</label><input type="checkbox" class="switch" id="c${i}"></div>`).join('')}</div>
      <button class="btn btn-primary btn-block" data-act="again">Nochmal</button><a class="btn btn-ghost btn-block" href="#monolog">Anderes Thema</a>`;

    setView(`${topbar(`Monolog · Topic ${t.n}`, '#monolog')}<main class="page">${body}</main>`, {
      prep: () => { phase = 'prep'; paint(); },
      speakNow: () => { phase = 'speak'; paint(); },
      finish: () => {
        phase = 'check';
        if (rec && rec.state !== 'inactive') rec.stop(); /* onstop zeichnet neu */
        paint();
      },
      again: () => { if (audio) URL.revokeObjectURL(audio); audio = ''; notes = ''; phase = 'task'; paint(); },
      record: toggleRecord,
    });
    $('#notes')?.addEventListener('input', e => { notes = e.target.value; });
    $('#pic')?.addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      if (picture) URL.revokeObjectURL(picture);
      picture = URL.createObjectURL(f); paint();
    });
    /* Uhr läuft pro Phase weiter, auch wenn die Ansicht neu gezeichnet wird */
    if (phase === 'prep') stop = countdown(Math.ceil((endAt('prep', 900) - Date.now()) / 1000), () => toast('Vorbereitungszeit ist um'));
    if (phase === 'speak') stop = countdown(Math.ceil((endAt('speak', 300) - Date.now()) / 1000), () => toast('5 Minuten sind um'));
    if (phase === 'task' || phase === 'check') ends = {};
  }
  let ends = {};
  const endAt = (key, sec) => (ends[key] ||= Date.now() + sec * 1000);

  async function toggleRecord() {
    if (rec) { rec.stop(); return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (gone || phase !== 'speak') return releaseMic();
      const chunks = [], r = new MediaRecorder(stream);
      r.ondataavailable = e => chunks.push(e.data);
      r.onstop = () => {
        rec = null; releaseMic(); if (gone) return;
        if (audio) URL.revokeObjectURL(audio);
        audio = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
        if (phase === 'speak') toast('Aufnahme bereit – nach „Fertig“ anhören');
        paint();
      };
      r.start(); rec = r; paint();
    } catch (e) { releaseMic(); toast('Mikrofon nicht verfügbar'); }
  }
  paint();
}

export function viewDialog(n) {
  const t = topicByN(n); if (!t) return chooser('dialog');
  let q = 0, role = Math.random() < 0.5 ? 'pro' : 'con', running = false, queue = [], current = '', help = false, stop = null, end = 0;
  const NAME = { pro: 'Pro', con: 'Contra' };
  const other = () => (role === 'pro' ? 'con' : 'pro');

  const nextArgument = () => {
    if (!queue.length) { current = 'Let us come to a conclusion. Where do we agree, and where do we still disagree?'; return; }
    current = queue.shift();
  };
  function paint() {
    stop?.(); stop = null;
    const d = t.debates[q];
    const body = !running ? `
      ${t.debates.map((x, i) => `<button class="card goal-opt ${i === q ? 'on' : ''}" data-act="pick" data-i="${i}" lang="en"><b>${esc(x.q)}</b></button>`).join('')}
      <p>Deine Seite: <b>${NAME[role]}</b> · <button class="link" data-act="swap">wechseln</button></p>
      <button class="btn btn-primary btn-block btn-lg" data-act="start">Dialog starten (10 min)</button>${phraseBox(PHRASES.dialogue)}`
      : `<div class="clock" id="clock"></div>
      <div class="card topic-sec" lang="en"><b>${esc(d.q)}</b><p class="muted small">You: ${NAME[role]}</p></div>
      <div class="card topic-sec partner"><p class="muted small">Dein Gegenüber sagt:</p><p class="quote" lang="en" id="partner">${esc(current)}</p>${speakBtn(current, 'en')}</div>
      <p class="muted small">Antworte laut: erst auf das Argument eingehen, dann dein eigenes nennen.</p>
      <button class="btn btn-primary btn-block btn-lg" data-act="next">Nächstes Argument</button>
      <button class="btn btn-ghost btn-block" data-act="help">${help ? 'Meine Argumente ausblenden' : 'Meine Argumente zeigen'}</button>
      ${help ? `<ul class="card topic-sec steps" lang="en">${d[role].map(a => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}
      <button class="btn btn-ghost btn-block" data-act="end">Beenden</button>${phraseBox(PHRASES.dialogue)}`;
    setView(`${topbar(`Dialog · Topic ${t.n}`, '#dialog')}<main class="page">${body}</main>`, {
      pick: el => { q = +el.dataset.i; paint(); },
      swap: () => { role = other(); paint(); },
      start: () => { running = true; help = false; queue = shuffle(t.debates[q][other()]); end = Date.now() + 600000; nextArgument(); paint(); speak(current, 'en'); },
      next: () => { nextArgument(); paint(); speak(current, 'en'); },
      help: () => { help = !help; paint(); },
      end: () => { running = false; stopSpeech(); paint(); },
    });
    if (running) stop = countdown(Math.ceil((end - Date.now()) / 1000), () => toast('10 Minuten sind um'));
  }
  paint();
}
