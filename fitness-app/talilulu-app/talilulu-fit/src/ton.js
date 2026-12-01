// Eigene Soundeffekte (selbst erzeugt, kein Urheberrecht von anderen).
// Musik von anderen Apps läuft weiter (mixWithOthers), Lautlos-Schalter am iPhone wird respektiert.
import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';

const QUELLEN = {
  tap: require('../assets/ton/tap.wav'),
  auswahl: require('../assets/ton/auswahl.wav'),
  satz: require('../assets/ton/satz.wav'),
  uebung: require('../assets/ton/uebung.wav'),
  feier: require('../assets/ton/feier.wav'),
  piep: require('../assets/ton/piep.wav'),
  los: require('../assets/ton/los.wav'),
  sprung: require('../assets/ton/sprung.wav'),
};
const P = {};
let an = true;
let bereit = false;

function vorbereiten() {
  if (bereit) return;
  bereit = true;
  setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers' }).catch(() => {});
  for (const k of Object.keys(QUELLEN)) {
    try { P[k] = createAudioPlayer(QUELLEN[k]); P[k].volume = k === 'tap' ? 0.5 : 0.8; } catch (e) {}
  }
}

export const tonAn = (v) => { an = v; };
export function ton(name) {
  if (!an) return;
  try {
    vorbereiten();
    const p = P[name];
    if (!p) return;
    p.seekTo(0);
    p.play();
  } catch (e) {}
}
