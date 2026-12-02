// Lokale Ersatz-Datenbank für die Entwicklung mit `npm run dev`.
// Auf claude.ai stellt die Seite selbst `window.claude` (Datenbank + Nutzer) bereit.
// Lokal gibt es das nicht. Dann springt diese Datei ein: gleiche Schnittstelle, gespeichert im localStorage
// dieses Browsers, ein lokaler Nutzer. So lässt sich die App ohne claude.ai komplett ausprobieren.
(function () {
  if (window.claude && typeof window.claude.use === 'function') return; // auf claude.ai nichts tun

  const SCHLUESSEL = 'talulu-lokale-db';
  const ICH = 'lokal-ich';
  let speicher = {};
  try { speicher = JSON.parse(localStorage.getItem(SCHLUESSEL) || '{}'); } catch { speicher = {}; }
  const abos = new Set();
  const teile = (pfad) => pfad.split('/');
  const kopie = (x) => JSON.parse(JSON.stringify(x));

  function sichern() {
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify(speicher)); }
    catch (e) { const f = new Error('Lokaler Speicher ist voll.'); f.code = 'resource_exhausted'; throw f; }
  }
  function benachrichtigen() { setTimeout(() => abos.forEach((f) => f()), 0); }

  function dokument(pfad) {
    return {
      id: teile(pfad).pop(),
      path: pfad,
      async get() { const da = pfad in speicher; return { id: teile(pfad).pop(), exists: da, data: () => (da ? kopie(speicher[pfad]) : undefined), metadata: { fromCache: false, hasPendingWrites: false } }; },
      async set(daten) { const alt = speicher[pfad]; speicher[pfad] = kopie(daten); try { sichern(); } catch (e) { if (alt === undefined) delete speicher[pfad]; else speicher[pfad] = alt; throw e; } benachrichtigen(); },
      async update(daten) { speicher[pfad] = { ...(speicher[pfad] || {}), ...kopie(daten) }; sichern(); benachrichtigen(); },
      async delete() { delete speicher[pfad]; sichern(); benachrichtigen(); },
      onSnapshot(weiter) {
        const lauf = () => this.get().then(weiter);
        abos.add(lauf); setTimeout(lauf, 0);
        return () => abos.delete(lauf);
      },
      collection(unter) { return sammlung(pfad + '/' + unter); },
    };
  }

  function sammlung(pfad) {
    const tiefe = teile(pfad).length + 1;
    const holen = () => Object.keys(speicher)
      .filter((k) => k.startsWith(pfad + '/') && teile(k).length === tiefe)
      .map((k) => ({ id: teile(k).pop(), exists: true, data: () => kopie(speicher[k]), metadata: { fromCache: false, hasPendingWrites: false } }));
    const abfrage = {
      path: pfad,
      where() { return abfrage; },
      orderBy() { return abfrage; },
      limit() { return abfrage; },
      async get() { const docs = holen(); return { docs, size: docs.length, empty: !docs.length, docChanges: () => [], metadata: { fromCache: false, hasPendingWrites: false } }; },
      onSnapshot(weiter) {
        const lauf = () => abfrage.get().then(weiter);
        abos.add(lauf); setTimeout(lauf, 0);
        return () => abos.delete(lauf);
      },
      doc(id) { return dokument(pfad + '/' + (id || Date.now().toString(36) + Math.random().toString(36).slice(2, 8))); },
      async add(daten) { const d = abfrage.doc(); await d.set(daten); return d; },
    };
    return abfrage;
  }

  const db = { doc: dokument, collection: sammlung };
  const user = {
    async id() { return ICH; },
    async me() { return { id: ICH, name: 'Lokal' }; },
    async isOwner() { return true; },
    async canEdit() { return true; },
    async can() { return true; },
    async profiles(ids) { return Object.fromEntries((ids || []).map((i) => [i, { id: i, name: '' }])); },
  };
  window.claude = { use: async (name) => (name === 'db' ? db : name === 'user' ? user : null) };
  // Hilfe für Tests: komplette lokale Daten löschen mit  talulu.datenLoeschen()  in der Browser-Konsole
  window.talulu = { datenLoeschen() { localStorage.removeItem(SCHLUESSEL); location.reload(); } };
})();
