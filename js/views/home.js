import { esc, dayKey, uid } from '../util.js';
import { cardState, isDue, currentStreak, parseImport, newCard, areaOf, AREAS } from '../core.js';
import { DB, save } from '../store.js';
import { knowledgeStatus } from './knowledge.js';
import { $, setView, render, go, toast, ICON, LOGO, isStandalone, isIOS } from '../ui.js';

export function viewHome() {
  const streak = currentStreak(DB.stats);
  const area = DB.settings.area;
  const mine = DB.sets.filter(s => areaOf(s) === area);
  const dueTotal = mine.reduce((n, s) => n + s.cards.filter(c => isDue(c)).length, 0);
  const today = DB.stats.days[dayKey()] || 0;
  const dueSets = mine.filter(s => s.cards.some(c => isDue(c))).map(s => s.id);
  const sets = [...mine].sort(area === 'en'
    ? (a, b) => a.title.localeCompare(b.title, 'de', { numeric: true })
    : (a, b) => b.updated - a.updated);
  const setsHtml = sets.length ? sets.map(s => {
    const due = s.cards.filter(c => isDue(c)).length;
    const known = s.cards.filter(c => cardState(c) === 'known').length;
    const pct = s.cards.length ? Math.round(known / s.cards.length * 100) : 0;
    return `<a class="set-tile" href="#set/${s.id}"><div class="set-tile-title">${esc(s.title)}</div>
      <div class="set-tile-meta"><span class="pill">${s.cards.length} Begriffe</span>${due ? `<span class="pill pill-warn">${due} fällig</span>` : ''}${pct ? `<span class="pill">${pct}% gelernt</span>` : ''}</div>
      <div class="progress"><div style="width:${pct}%"></div></div></a>`;
  }).join('') : `<div class="empty card">Noch keine Sets.<br>${area === 'en' ? 'Lade deine Vokabeldateien oder leg ein eigenes Set an.' : 'Leg ein eigenes Set an oder hol dir eins aus der Bibliothek.'}</div>`;

  const tabs = `<nav class="area-tabs" aria-label="Sprache">${Object.entries(AREAS).map(([k, v]) => `<button data-act="area" data-a="${k}" class="${k === area ? 'on' : ''}" aria-pressed="${k === area}">${v}</button>`).join('')}</nav>`;
  const ks = area === 'en' ? knowledgeStatus() : null;
  const ksLine = ks && (ks.questions || ks.talks) ? `<div class="card know-due"><div><b>Wissen: heute fällig</b><span class="muted small">${[ks.questions && `${ks.questions} ${ks.questions === 1 ? 'Frage' : 'Fragen'}`, ks.talks && `${ks.talks} ${ks.talks === 1 ? 'Sprechaufgabe' : 'Sprechaufgaben'}`].filter(Boolean).join(' · ')}</span></div>
      <a class="btn btn-primary btn-sm" href="${ks.questions ? '#quiz/mix' : '#wissen/4'}">Los</a></div>` : '';
  const exam = area === 'en' ? `<div class="section-head"><h2>Kommunikationsprüfung · März 2027</h2></div>${ksLine}
      <div class="mode-grid exam-grid"><a class="mode" href="#wissen">${ICON.learn}Wissen</a><a class="mode" href="#topic">${ICON.cards}Themenkarten</a><a class="mode" href="#monolog">${ICON.speaker}Monolog</a><a class="mode" href="#dialog">${ICON.swap}Dialog</a></div>` : '';
  const listBtn = area === 'en'
    ? `<label class="btn btn-ghost btn-sm">${ICON.upload} Dateien<input type="file" id="h-files" accept=".txt,.tsv,text/plain" multiple hidden></label>`
    : `<a class="btn btn-ghost btn-sm" href="#library">${ICON.cards} Bibliothek</a>`;

  const install = !isStandalone() && !DB.settings.hideInstall ? `<div class="card install">${LOGO}<div><b>Als App installieren</b>${isIOS
    ? 'In Safari unten auf <b style="display:inline">Teilen</b> tippen und dann <b style="display:inline">„Zum Home-Bildschirm“</b> wählen. Danach immer über das App-Symbol starten.'
    : 'Im Browser-Menü „Zum Startbildschirm hinzufügen“ wählen.'}</div><button class="icon-btn" data-act="hideInstall" aria-label="Ausblenden">${ICON.close}</button></div>` : '';

  setView(`
    <header class="topbar home-top"><div class="brand">${LOGO}<span>QuizLis</span></div><a class="icon-btn" href="#settings" aria-label="Einstellungen">${ICON.gear}</a></header>
    <main class="page">
      ${install}
      ${tabs}
      <section class="hero-card">
        <div class="streak"><div class="streak-num">🔥 ${streak}</div><div class="streak-label">${streak === 1 ? 'Tag' : 'Tage'} in Folge</div></div>
        <div class="hero-text">${dueTotal
          ? `<b>${dueTotal} ${dueTotal === 1 ? 'Karte ist' : 'Karten sind'}</b> heute zur Wiederholung fällig.<br><button class="btn" data-act="reviewAll">Jetzt wiederholen</button>`
          : (today ? 'Stark – heute schon gelernt! 💪 Keine Wiederholungen mehr fällig.' : 'Heute noch nicht gelernt. Ein paar Minuten reichen schon!')}</div>
      </section>
      ${exam}
      <div class="section-head"><h2>Deine Sets</h2><div class="head-btns">${listBtn}<a class="btn btn-primary btn-sm" href="#edit/new">${ICON.plus} Neu</a></div></div>
      <div class="set-list">${setsHtml}</div>
    </main>`, {
    hideInstall: () => { DB.settings.hideInstall = true; save(); render(); },
    reviewAll: () => go(`learn/${dueSets.join(',')}`),
    area: t => { DB.settings.area = t.dataset.a; save(); render(); },
  });
  $('#h-files')?.addEventListener('change', e => importFiles([...e.target.files]));
}

/* Eine Textdatei = ein englisches Set; vorhandene Titel werden übersprungen */
async function importFiles(files) {
  let added = 0, skipped = 0;
  for (const f of files) {
    const title = f.name.replace(/\.(txt|tsv)$/i, '').replace(/^Vokabeln\s+/i, '').trim() || 'Vokabeln';
    const rows = parseImport(await f.text());
    if (!rows.length || DB.sets.some(s => s.title === title && s.termLang === 'en')) { skipped++; continue; }
    DB.sets.push({ id: uid(), libKey: null, goal: null, title, desc: '', termLang: 'en', defLang: 'de', created: Date.now(), updated: Date.now(), lastTest: null, cards: rows.map(r => newCard(r.term, r.def)) });
    added++;
  }
  if (added) save();
  render();
  toast(`${added} ${added === 1 ? 'Set' : 'Sets'} geladen${skipped ? `, ${skipped} übersprungen (schon da oder leer)` : ''}`);
}
