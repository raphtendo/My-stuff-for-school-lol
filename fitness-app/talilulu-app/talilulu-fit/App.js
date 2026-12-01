import { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Animated, Easing, Modal } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { useFonts, Fredoka_600SemiBold } from '@expo-google-fonts/fredoka';
import { Nunito_700Bold, Nunito_800ExtraBold, Nunito_900Black } from '@expo-google-fonts/nunito';
import Teddy from './src/Teddy';
import { C, F } from './src/farben';

/* ---------- Daten ---------- */
const KEY = 'talilulu-fit-v1';
const ZIELE = [
  { id: 'muskeln', name: 'Muskeln aufbauen', will: 'Muskeln aufbauen', farbe: 'gelb' },
  { id: 'bewegen', name: 'Mehr bewegen', will: 'dich mehr bewegen', farbe: 'orange' },
  { id: 'schlaf', name: 'Besser schlafen', will: 'besser schlafen', farbe: 'blau' },
  { id: 'aussehen', name: 'Besser aussehen', will: 'besser aussehen', farbe: 'lila' },
  { id: 'gesund', name: 'Gesünder leben', will: 'gesünder leben', farbe: 'gruen' },
];
const AUFGABEN = {
  muskeln: ['10 Liegestütze (Knie okay!)', '3 × 12 Kniebeugen', '30 Sek. Plank, 3 Mal', '12 Ausfallschritte pro Bein'],
  bewegen: ['15 Min. Spaziergang', '5 Min. Dehnen', '1 Lied lang tanzen', '4.000 Schritte'],
  schlaf: ['Vor 23 Uhr ins Bett', '30 Min. vorm Schlafen kein Handy', 'Zimmer kurz lüften'],
  aussehen: ['Gesicht waschen + eincremen', '3× an aufrechte Haltung denken', 'Sonnencreme drauf'],
  gesund: ['2 Gläser Wasser extra', '1 Portion Obst oder Gemüse', 'Protein zum Mittag'],
};
const KAT = { muskeln: 'Kraft', bewegen: 'Bewegung', schlaf: 'Schlaf', aussehen: 'Aussehen', gesund: 'Gesundheit' };
const RUHE_MAX = 2;
const heute0 = Math.floor(Date.now() / 86400000);

function aufgabenFuer(tag, ziele) {
  const z = ziele.length ? ziele : ['bewegen', 'gesund'];
  const liste = [];
  for (let i = 0; liste.length < 3 && i < 15; i++) {
    const zid = z[(tag + i) % z.length];
    const pool = AUFGABEN[zid];
    const text = pool[(tag * 3 + i) % pool.length];
    if (!liste.some((a) => a.text === text)) liste.push({ id: zid + ':' + text, zid, text });
  }
  return liste;
}

/* ---------- Bausteine ---------- */
function Knopf({ titel, onPress, farbe = 'pink', hell = false, disabled }) {
  const bg = disabled ? C.radiergummi : hell ? C.weiss : C[farbe];
  const kante = disabled ? C.bleistift : hell ? C.radiergummi : C[farbe + 'D'];
  return (
    <Pressable onPress={onPress} disabled={disabled}>
      {({ pressed }) => (
        <View style={[s.knopf, { backgroundColor: bg, borderBottomColor: kante, borderBottomWidth: pressed ? 0 : 5, marginTop: pressed ? 5 : 0 }, hell && { borderWidth: 2, borderColor: C.radiergummi }]}>
          <Text style={[s.knopfText, { color: disabled ? C.graphit : hell ? C.tusche : C.weiss }]}>{titel.toUpperCase()}</Text>
        </View>
      )}
    </Pressable>
  );
}

function Feier({ sichtbar, streak, onClose }) {
  const y = useRef(new Animated.Value(0)).current;
  const sc = useRef(new Animated.Value(1)).current;
  const txt = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!sichtbar) return;
    y.setValue(0); sc.setValue(1); txt.setValue(0);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    // Ausholen → Sprung → Landung → Nachschwingen (Trickfilm-Regeln)
    Animated.sequence([
      Animated.timing(sc, { toValue: 0.86, duration: 160, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(sc, { toValue: 1.08, duration: 200, useNativeDriver: true }),
        Animated.timing(y, { toValue: -90, duration: 300, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.timing(y, { toValue: 0, duration: 260, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
      Animated.timing(sc, { toValue: 0.84, duration: 80, useNativeDriver: true }),
      Animated.spring(sc, { toValue: 1, friction: 3, useNativeDriver: true }),
    ]).start();
    Animated.timing(txt, { toValue: 1, duration: 400, delay: 700, easing: Easing.out(Easing.back(2)), useNativeDriver: true }).start();
  }, [sichtbar]);
  return (
    <Modal visible={sichtbar} animationType="fade" transparent={false} onRequestClose={onClose}>
      <Pressable style={s.feier} onPress={onClose}>
        <Animated.Text style={[s.geschafft, { transform: [{ scale: txt }] }]}>Geschafft!</Animated.Text>
        <Animated.View style={{ transform: [{ translateY: y }, { scaleY: sc }, { scaleX: Animated.divide(1, sc) }] }}>
          <Teddy size={260} mood="happy" />
        </Animated.View>
        <Text style={s.h1}>🔥 {streak} {streak === 1 ? 'Tag' : 'Tage'} Streak!</Text>
        <Text style={s.leise}>Fertig für heute. Leg das Handy weg, du hast es dir verdient.</Text>
        <View style={{ alignSelf: 'stretch', marginTop: 16 }}><Knopf titel="Weiter" onPress={onClose} /></View>
      </Pressable>
    </Modal>
  );
}

/* ---------- App ---------- */
export default function App() {
  const [fonts] = useFonts({ Fredoka_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold, Nunito_900Black });
  const [st, setSt] = useState(null);
  const [feier, setFeier] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => setSt(raw ? JSON.parse(raw) : { start: false, ziele: [], hist: {}, extra: 0 }))
      .catch(() => setSt({ start: false, ziele: [], hist: {}, extra: 0 }));
  }, []);
  const speichern = (neu) => { setSt(neu); AsyncStorage.setItem(KEY, JSON.stringify(neu)).catch(() => {}); };

  if (!fonts || !st) return <View style={{ flex: 1, backgroundColor: C.creme }} />;

  const tag = heute0 + (st.extra || 0);
  const h = st.hist[tag] || { done: [], ruhe: false };
  const ok = (d) => { const x = st.hist[d]; return !!x && (x.ruhe || x.done.length >= 3); };
  let streak = 0; { let d = ok(tag) ? tag : tag - 1; while (ok(d)) { streak++; d--; } }
  let ruheGenutzt = 0; for (let d = tag - 6; d <= tag; d++) if (st.hist[d]?.ruhe) ruheGenutzt++;
  let gut = 0, tage = 0; for (let d = tag - 6; d < tag; d++) if (d >= (st.erster ?? tag)) { tage++; if (ok(d)) gut++; }
  const quote = tage ? (gut + (ok(tag) ? 1 : 0)) / (tage + 1) : 1;
  const wetter = quote >= 0.7 ? 'sonne' : quote >= 0.4 ? 'wolkig' : 'grau';
  const aufgaben = aufgabenFuer(tag, st.ziele);
  const fertig = h.ruhe ? 3 : h.done.length;
  const ziel = ZIELE.find((z) => z.id === st.ziele[0]);

  /* Start: Ziele wählen */
  if (!st.start) {
    return (
      <SafeAreaProvider><SafeAreaView style={s.screen}><StatusBar style="dark" />
        <ScrollView contentContainerStyle={{ padding: 20, gap: 12 }}>
          <View style={{ alignItems: 'center' }}><Teddy size={200} mood="happy" /></View>
          <Text style={[s.h1, { textAlign: 'center', fontSize: 34, color: C.orange }]}>Talilulu</Text>
          <Text style={[s.leise, { textAlign: 'center' }]}>Was willst du erreichen? Wähle so viele, wie du willst.</Text>
          {ZIELE.map((z) => {
            const an = st.ziele.includes(z.id);
            return (
              <Pressable key={z.id} onPress={() => { Haptics.selectionAsync().catch(() => {}); speichern({ ...st, ziele: an ? st.ziele.filter((x) => x !== z.id) : [...st.ziele, z.id] }); }}
                style={[s.chip, an && { borderColor: C.pink, backgroundColor: C.pinkH, borderBottomColor: C.pink }]}>
                <View style={[s.punkt, { backgroundColor: C[z.farbe] }]} />
                <Text style={[s.chipText, an && { color: C.pinkD }]}>{z.name}</Text>
              </Pressable>
            );
          })}
          <Knopf titel="Los geht's" disabled={!st.ziele.length} onPress={() => speichern({ ...st, start: true, erster: tag })} />
          <Text style={[s.leise, { textAlign: 'center', fontSize: 12 }]}>Für immer gratis. Alle Aufgaben, alle Trainings.</Text>
        </ScrollView>
      </SafeAreaView></SafeAreaProvider>
    );
  }

  const himmel = { sonne: C.blauH, wolkig: '#DCE7EE', grau: '#E2E6E9' }[wetter];
  const sagt = ok(tag)
    ? h.ruhe ? 'Ruhetag! Erholung ist Training für deine Muskeln.' : 'Fertig für heute! Leg das Handy weg. 😎'
    : fertig === 0 ? `Du wolltest ${ziel ? ziel.will : 'fitter werden'}. Heute: 3 kleine Aufgaben!`
    : fertig === 1 ? 'Stark! Noch 2.' : 'Nur noch eine! Ich werde nervös.';

  const abhaken = (a) => {
    if (ok(tag) && !h.done.includes(a.id)) return;
    const done = h.done.includes(a.id) ? h.done.filter((x) => x !== a.id) : [...h.done, a.id];
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    speichern({ ...st, hist: { ...st.hist, [tag]: { ...h, done } } });
    if (done.length >= 3 && h.done.length < 3) setTimeout(() => setFeier(true), 250);
  };

  return (
    <SafeAreaProvider><SafeAreaView style={s.screen}><StatusBar style="dark" />
      <View style={s.kopf}>
        <Text style={s.stat}>🔥 {streak}</Text>
        <Text style={[s.stat, { color: C.gelbD }]}>⚡ {Object.values(st.hist).reduce((n, x) => n + x.done.length * 10, 0)}</Text>
        <Pressable onPress={() => speichern({ ...st, extra: (st.extra || 0) + 1 })} style={s.test}><Text style={s.testText}>Nächster Tag ›</Text></Pressable>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <View style={[s.himmel, { backgroundColor: himmel }]}>
          {wetter !== 'grau' && <View style={[s.sonne, { opacity: wetter === 'sonne' ? 1 : 0.6 }]} />}
          <View style={{ marginLeft: -6, marginBottom: -12 }}><Teddy size={150} mood={ok(tag) ? 'happy' : 'idle'} /></View>
          <View style={s.blase}><Text style={s.blaseText}>{sagt}</Text></View>
        </View>

        <View style={s.karte}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={s.label}>HEUTE</Text><Text style={s.chipText}>{fertig}/3</Text>
          </View>
          <View style={s.balken}><View style={[s.balkenFill, { width: `${(fertig / 3) * 100}%` }]} /></View>
        </View>

        {h.ruhe ? (
          <View style={s.karte}><Text style={[s.chipText, { textAlign: 'center' }]}>🌙 Ruhetag genommen. Dein Streak ist sicher.</Text></View>
        ) : aufgaben.map((a) => {
          const fertigA = h.done.includes(a.id);
          const farbe = ZIELE.find((z) => z.id === a.zid).farbe;
          const schrift = farbe === 'lila' ? C.weiss : C.tusche; // Kontrast nach WCAG
          return (
            <Pressable key={a.id} onPress={() => abhaken(a)}>
              {({ pressed }) => (
                <View style={[s.aufgabe, { backgroundColor: C[farbe], borderBottomColor: C[farbe + 'D'], borderBottomWidth: pressed ? 0 : 5, marginTop: pressed ? 5 : 0, opacity: fertigA ? 0.6 : 1 }]}>
                  <View style={{ flex: 1 }}>
                    <Text style={[s.aufgabeKat, { color: schrift }]}>{KAT[a.zid].toUpperCase()}</Text>
                    <Text style={[s.aufgabeText, { color: schrift }]}>{a.text}</Text>
                  </View>
                  <View style={[s.haken, { borderColor: schrift === C.weiss ? 'rgba(255,255,255,0.75)' : 'rgba(60,60,60,0.35)' }, fertigA && { backgroundColor: C.weiss }]}>{fertigA && <Text style={{ color: C.gruen, fontFamily: F.knopf }}>✓</Text>}</View>
                </View>
              )}
            </Pressable>
          );
        })}

        {!ok(tag) && !h.ruhe && h.done.length === 0 && (
          <Knopf hell titel={ruheGenutzt >= RUHE_MAX ? 'Ruhetage aufgebraucht' : `Ruhetag nehmen (${RUHE_MAX - ruheGenutzt} übrig)`} disabled={ruheGenutzt >= RUHE_MAX}
            onPress={() => speichern({ ...st, hist: { ...st.hist, [tag]: { ...h, ruhe: true } } })} />
        )}
        <Text style={[s.leise, { textAlign: 'center', fontSize: 12 }]}>Wetter = wie gut du die letzten 7 Tage dabei warst.</Text>
        <Pressable onPress={() => speichern({ start: false, ziele: [], hist: {}, extra: 0 })}><Text style={[s.leise, { textAlign: 'center', fontSize: 12, textDecorationLine: 'underline' }]}>Alles zurücksetzen (Test)</Text></Pressable>
      </ScrollView>
      <Feier sichtbar={feier} streak={streak} onClose={() => setFeier(false)} />
    </SafeAreaView></SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.creme },
  kopf: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 2, borderBottomColor: C.cremeD },
  stat: { fontFamily: F.knopf, fontSize: 18, color: C.orangeD },
  test: { marginLeft: 'auto', borderWidth: 2, borderStyle: 'dashed', borderColor: C.bleistift, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6 },
  testText: { fontFamily: F.knopf, fontSize: 12, color: C.graphit },
  h1: { fontFamily: F.head, fontSize: 26, color: C.tusche },
  leise: { fontFamily: F.text, fontSize: 15, color: C.graphit, lineHeight: 21 },
  label: { fontFamily: F.knopf, fontSize: 12, letterSpacing: 1.2, color: C.graphit },
  knopf: { borderRadius: 16, paddingVertical: 15, alignItems: 'center' },
  knopfText: { fontFamily: F.knopf, fontSize: 16, letterSpacing: 1 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.weiss, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 5, borderRadius: 16, padding: 14 },
  chipText: { fontFamily: F.textX, fontSize: 16, color: C.tusche },
  punkt: { width: 28, height: 28, borderRadius: 9 },
  himmel: { height: 190, borderRadius: 24, overflow: 'hidden', flexDirection: 'row', alignItems: 'flex-end' },
  sonne: { position: 'absolute', right: 22, top: 18, width: 58, height: 58, borderRadius: 29, backgroundColor: C.gelb },
  blase: { flex: 1, backgroundColor: C.weiss, borderRadius: 16, padding: 12, marginRight: 12, marginBottom: 22 },
  blaseText: { fontFamily: F.textX, fontSize: 14, color: C.tusche },
  karte: { backgroundColor: C.weiss, borderRadius: 20, borderWidth: 2, borderColor: C.radiergummi, padding: 14, gap: 8 },
  balken: { height: 16, borderRadius: 99, backgroundColor: C.radiergummi, overflow: 'hidden' },
  balkenFill: { height: '100%', backgroundColor: C.gruen, borderRadius: 99 },
  aufgabe: { flexDirection: 'row', alignItems: 'center', borderRadius: 18, padding: 14 },
  aufgabeKat: { fontFamily: F.knopf, fontSize: 11, letterSpacing: 1, color: C.weiss, opacity: 0.9 },
  aufgabeText: { fontFamily: F.knopf, fontSize: 16, color: C.weiss },
  haken: { width: 32, height: 32, borderRadius: 16, borderWidth: 3, borderColor: 'rgba(255,255,255,0.75)', alignItems: 'center', justifyContent: 'center' },
  feier: { flex: 1, backgroundColor: C.creme, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 10 },
  geschafft: { fontFamily: F.head, fontSize: 44, color: C.gruen },
});
