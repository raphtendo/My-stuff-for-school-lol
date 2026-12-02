import { defineConfig } from 'vite';

// Talulu-Prototyp: reines HTML/CSS/JS. index.html ist der Einstieg,
// avatar-lib.js und lokale-db.js liegen in public/ und werden unverändert ausgeliefert.
export default defineConfig({
  server: { port: 5173 },
  build: { outDir: 'dist' },
});
