/* Sprachaufnahme fürs Sprechtraining – bleibt nur im Speicher, wird nie gespeichert */
import { toast } from './ui.js';

export function recorder(onChange) {
  let rec = null, stream = null, url = '', gone = false;
  const release = () => { stream?.getTracks().forEach(t => t.stop()); stream = null; };
  return {
    get active() { return !!rec; },
    get url() { return url; },
    async toggle() {
      if (rec) { rec.stop(); return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (gone) return release();
        const chunks = [], r = new MediaRecorder(stream);
        r.ondataavailable = e => chunks.push(e.data);
        r.onstop = () => {
          rec = null; release(); if (gone) return;
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
          onChange();
        };
        r.start(); rec = r; onChange();
      } catch (e) { release(); toast('Mikrofon nicht verfügbar'); }
    },
    stop() { try { if (rec && rec.state !== 'inactive') rec.stop(); } catch (e) { /* */ } },
    clear() { if (url) URL.revokeObjectURL(url); url = ''; },
    dispose() { gone = true; this.stop(); release(); if (url) URL.revokeObjectURL(url); url = ''; },
  };
}
