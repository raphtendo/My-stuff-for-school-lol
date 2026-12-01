import { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Animated, Easing, TextInput, Modal, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { SvgXml } from 'react-native-svg';
import { useFonts, Fredoka_600SemiBold } from '@expo-google-fonts/fredoka';
import { Nunito_700Bold, Nunito_800ExtraBold, Nunito_900Black } from '@expo-google-fonts/nunito';
import { C, F } from './src/farben';
import { OPT, NAMES, randomAv, validAv, avatar } from './src/avatar';
import { UEBUNGEN, MUSKELN, GERAETE, VORLAGEN, uebung, muskel, bildTeile } from './src/uebungen';
import { ton, tonAn } from './src/ton';

const KEY = 'talilulu-fitness-v2';
const TAGE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const PAUSE = 60;
const LOB = ['Stark!', 'Super!', 'Weiter so!', 'Läuft!', 'Mega!', 'Sauber!', 'Bärenstark!'];
const tag0 = Math.floor(Date.now() / 86400000);
const wochentag = (tag) => (new Date(tag * 86400000).getUTCDay() + 6) % 7;
const vibe = (t = 'leicht') => {
  const H = Haptics;
  (t === 'erfolg' ? H.notificationAsync(H.NotificationFeedbackType.Success) : H.impactAsync(t === 'mittel' ? H.ImpactFeedbackStyle.Medium : H.ImpactFeedbackStyle.Light)).catch(() => {});
};
const neuerStand = () => ({ start: false, name: '', av: randomAv(), plan: [], log: {}, extra: 0, erster: null, ton: true });
const dunkleSchrift = (f) => ['gelb', 'blau', 'gruen', 'orange'].includes(f);
const einfach = (t) => t.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, '');
const Av = ({ a, w }) => <SvgXml xml={avatar(a, { w })} width={w} height={w * 1.25} />;

/* ---------- Animations-Bausteine ---------- */
function Einblenden({ children, style, von = 14 }) {
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.timing(a, { toValue: 1, duration: 280, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start(); }, []);
  return <Animated.View style={[{ opacity: a, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [von, 0] }) }] }, style]}>{children}</Animated.View>;
}
function Pop({ wert, children, style }) { // hüpft kurz, wenn sich "wert" ändert
  const a = useRef(new Animated.Value(1)).current;
  const erst = useRef(true);
  useEffect(() => {
    if (erst.current) { erst.current = false; return; }
    a.setValue(0.88);
    Animated.spring(a, { toValue: 1, friction: 3, tension: 160, useNativeDriver: true }).start();
  }, [wert]);
  return <Animated.View style={[{ transform: [{ scale: a }] }, style]}>{children}</Animated.View>;
}
function Atmen({ children }) { // ruhiges Atmen für den Charakter
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const l = Animated.loop(Animated.sequence([
      Animated.timing(a, { toValue: 1, duration: 1300, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(a, { toValue: 0, duration: 1300, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ]));
    l.start(); return () => l.stop();
  }, []);
  return <Animated.View style={{ transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [0, -4] }) }, { scaleY: a.interpolate({ inputRange: [0, 1], outputRange: [1, 1.025] }) }] }}>{children}</Animated.View>;
}

/* ---------- Übungs-Bild (still oder animiert) ---------- */
function Bild({ u, w, anim }) {
  const t = useMemo(() => bildTeile(u), [u.id]);
  if (!anim) return <SvgXml xml={t.alle} width={w} height={w * 0.75} />;
  return <BildAnim t={t} w={w} />;
}
function BildAnim({ t, w }) {
  const s = w / 120;
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    v.setValue(0);
    const linear = t.art === 'dreh' || t.art === 'lauf';
    const l = linear
      ? Animated.loop(Animated.timing(v, { toValue: 1, duration: t.art === 'dreh' ? 1400 : 650, easing: Easing.linear, useNativeDriver: true }))
      : Animated.loop(Animated.sequence([
          Animated.timing(v, { toValue: 1, duration: 850, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
          Animated.delay(120),
          Animated.timing(v, { toValue: 0, duration: 850, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
          Animated.delay(120),
        ]));
    l.start(); return () => l.stop();
  }, [t]);
  const iv = (a, b) => v.interpolate({ inputRange: [0, 1], outputRange: [a, b] });
  const amp = (t.amp || 0) * s;
  const bewegung = {
    y: () => [{ translateY: iv(0, amp) }],
    x: () => [{ translateX: iv(0, amp) }],
    lauf: () => [{ translateX: iv(0, amp) }],
    d: () => [{ translateX: iv(0, -amp * 0.8) }, { translateY: iv(0, amp * 0.55) }],
    p: () => [{ scale: iv(1, 1 + (t.amp || 0)) }],
    r: () => [{ rotate: iv('0deg', `${t.amp || 0}deg`) }],
    dreh: () => [{ rotate: iv('0deg', '360deg') }],
  }[t.art];
  const tr = bewegung ? bewegung() : [];
  const herkunft = t.ox != null ? { transformOrigin: `${t.ox * s}px ${(t.oy + 60) * s}px` } : null;
  const Schicht = ({ xml, style }) => xml ? (
    <Animated.View pointerEvents="none" style={[{ position: 'absolute', left: 0, top: -60 * s, width: w, height: 210 * s }, style]}>
      <SvgXml xml={xml.replace('viewBox="0 0 120 90"', 'viewBox="0 -60 120 210"')} width={w} height={210 * s} />
    </Animated.View>
  ) : null;
  return (
    <View style={{ width: w, height: w * 0.75, borderRadius: 18 * s, overflow: 'hidden' }}>
      <SvgXml xml={t.hinter} width={w} height={w * 0.75} />
      <Schicht xml={t.gegenSvg} style={{ transform: [{ translateY: iv(0, -(t.gAmp || 0) * s) }] }} />
      <Schicht xml={t.bewegSvg} style={[herkunft, { transform: tr }]} />
      <Schicht xml={t.obenSvg} />
    </View>
  );
}

/* ---------- Bausteine ---------- */
function Knopf({ titel, onPress, farbe = 'pink', hell, disabled, klein, leise }) {
  const bg = disabled ? C.radiergummi : hell ? C.weiss : C[farbe];
  const kante = disabled ? C.bleistift : hell ? C.radiergummi : C[farbe + 'D'];
  const schrift = disabled ? C.graphit : hell ? C.tusche : dunkleSchrift(farbe) ? C.tusche : C.weiss;
  return (
    <Pressable onPress={() => { if (!leise) ton('tap'); onPress && onPress(); }} disabled={disabled}>
      {({ pressed }) => (
        <View style={[s.knopf, klein && { paddingVertical: 10, paddingHorizontal: 14 }, { backgroundColor: bg, borderBottomColor: kante, borderBottomWidth: pressed ? 0 : 5, marginTop: pressed ? 5 : 0 }, hell && { borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: pressed ? 2 : 5 }]}>
          <Text style={[s.knopfText, klein && { fontSize: 13 }, { color: schrift }]}>{titel.toUpperCase()}</Text>
        </View>
      )}
    </Pressable>
  );
}
function Chip({ text, an, onPress, farbe = 'pink', klein }) {
  return (
    <Pressable onPress={() => { ton('tap'); vibe(); onPress(); }}>
      {({ pressed }) => (
        <View style={[s.chip, klein && { paddingHorizontal: 11, paddingVertical: 6 }, an && { backgroundColor: C[farbe], borderColor: C[farbe], borderBottomColor: C[farbe + 'D'] }, pressed && { borderBottomWidth: 2, marginTop: 2 }]}>
          <Text style={[s.chipText, klein && { fontSize: 13 }, an && { color: dunkleSchrift(farbe) ? C.tusche : C.weiss }]}>{text}</Text>
        </View>
      )}
    </Pressable>
  );
}
function Stepper({ wert, setWert, schritt = 1, min = 0, einheit = '' }) {
  const tipp = (d) => { ton('tap'); vibe(); setWert(Math.max(min, +(wert + d).toFixed(1))); };
  return (
    <View style={s.stepper}>
      <Pressable onPress={() => tipp(-schritt)} style={s.stepBtn}><Text style={s.stepTxt}>−</Text></Pressable>
      <Pop wert={wert}><Text style={s.stepWert}>{wert}{einheit}</Text></Pop>
      <Pressable onPress={() => tipp(schritt)} style={s.stepBtn}><Text style={s.stepTxt}>+</Text></Pressable>
    </View>
  );
}
function Balken({ anteil, farbe = 'gruen' }) {
  const a = useRef(new Animated.Value(anteil)).current;
  useEffect(() => { Animated.spring(a, { toValue: anteil, friction: 7, useNativeDriver: false }).start(); }, [anteil]);
  return (
    <View style={s.balken}>
      <Animated.View style={[s.balkenFill, { width: a.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }), backgroundColor: C[farbe] }]}>
        <View style={s.balkenGlanz} />
      </Animated.View>
    </View>
  );
}
function Zaehler({ ziel, nach = '', style }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0; const schritte = 20;
    const t = setInterval(() => { i++; setN(Math.round((ziel * i) / schritte)); if (i >= schritte) clearInterval(t); }, 40);
    return () => clearInterval(t);
  }, [ziel]);
  return <Text style={style}>{n}{nach}</Text>;
}

/* ---------- Charakter-Baukasten ---------- */
function Baukasten({ st, fertig, titel }) {
  const [kat, setKat] = useState('haut');
  const [av, setAv] = useState(validAv(st.av));
  const [name, setName] = useState(st.name || '');
  const farbe = ['haut', 'haarfarbe', 'oberteil'].includes(kat);
  const aendern = (neu) => { ton('auswahl'); vibe(); setAv(neu); };
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={s.h1}>{titel}</Text>
      <View style={s.buehne}>
        <Pop wert={JSON.stringify(av)}><Atmen><Av a={av} w={150} /></Atmen></Pop>
        <View style={{ position: 'absolute', right: 12, top: 12 }}><Knopf klein hell titel="🎲 Zufall" leise onPress={() => aendern(randomAv())} /></View>
      </View>
      {/* Kategorien brechen um statt seitlich zu scrollen: alles auf einen Blick */}
      <View style={s.wrap}>
        {Object.keys(OPT).map((k) => <Chip key={k} klein text={NAMES[k]} an={k === kat} onPress={() => setKat(k)} />)}
      </View>
      <Einblenden key={kat} von={8}>
        <View style={s.raster}>
          {OPT[kat].map((v) => (
            <Pressable key={v} onPress={() => aendern({ ...av, [kat]: v })} style={[s.opt, av[kat] === v && { borderColor: C.pink, backgroundColor: C.pinkH }]}>
              {farbe ? <View style={{ width: '72%', height: '72%', borderRadius: 99, backgroundColor: v }} /> : <Av a={{ ...av, [kat]: v }} w={54} />}
            </Pressable>
          ))}
        </View>
      </Einblenden>
      <Text style={s.label}>DEIN NAME</Text>
      <TextInput value={name} onChangeText={(t) => setName(t.slice(0, 20))} placeholder="z. B. Raphi" placeholderTextColor={C.bleistift} style={s.input} />
      <Knopf titel={st.start ? 'Speichern' : "Los geht's"} disabled={name.trim().length < 2} onPress={() => { vibe('mittel'); fertig({ ...st, av, name: name.trim() }); }} />
    </ScrollView>
  );
}

/* ---------- Übungs-Bibliothek ---------- */
function Bibliothek({ offen, schliessen, hinzufuegen, schonDrin }) {
  const [filter, setFilter] = useState('alle');
  const [geraet, setGeraet] = useState('alle');
  const [suche, setSuche] = useState('');
  const [gewaehlt, setGewaehlt] = useState([]);
  useEffect(() => { if (offen) { setGewaehlt([]); setSuche(''); } }, [offen]);
  const q = einfach(suche);
  const liste = useMemo(() => UEBUNGEN.filter((u) =>
    (filter === 'alle' || u.muskel === filter) && (geraet === 'alle' || u.geraet === geraet) &&
    (!q || einfach(u.name + muskel(u.muskel).name + GERAETE[u.geraet]).includes(q))), [filter, geraet, q]);
  const gruppen = MUSKELN.map((m) => ({ m, us: liste.filter((u) => u.muskel === m.id) })).filter((g) => g.us.length);
  const umschalten = (id) => {
    ton('auswahl'); vibe();
    setGewaehlt((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]));
  };
  return (
    <Modal visible={offen} animationType="slide" onRequestClose={schliessen}>
      <SafeAreaProvider><SafeAreaView style={s.screen}>
        <View style={s.kopfzeile}><Pressable onPress={schliessen}><Text style={s.x}>✕</Text></Pressable><Text style={[s.h2, { flex: 1 }]}>Übungen hinzufügen</Text></View>
        <View style={{ paddingHorizontal: 16, gap: 8, paddingBottom: 8, borderBottomWidth: 2, borderBottomColor: C.cremeD }}>
          <View style={s.suche}>
            <Text style={{ fontSize: 16 }}>🔍</Text>
            <TextInput value={suche} onChangeText={setSuche} placeholder="Suche: Name, Muskel oder Gerät" placeholderTextColor={C.bleistift} style={s.sucheInput} />
            {!!suche && <Pressable onPress={() => setSuche('')}><Text style={[s.x, { fontSize: 18 }]}>✕</Text></Pressable>}
          </View>
          <Text style={s.label}>MUSKEL</Text>
          <View style={s.wrap}>
            <Chip klein text="Alle" an={filter === 'alle'} onPress={() => setFilter('alle')} farbe="orange" />
            {MUSKELN.map((m) => <Chip klein key={m.id} text={m.name} an={filter === m.id} onPress={() => setFilter(filter === m.id ? 'alle' : m.id)} farbe={m.farbe} />)}
          </View>
          <Text style={s.label}>GERÄT</Text>
          <View style={s.wrap}>
            <Chip klein text="Alle" an={geraet === 'alle'} onPress={() => setGeraet('alle')} farbe="orange" />
            {Object.entries(GERAETE).map(([id, n]) => <Chip klein key={id} text={n} an={geraet === id} onPress={() => setGeraet(geraet === id ? 'alle' : id)} farbe="lila" />)}
          </View>
        </View>
        <ScrollView contentContainerStyle={{ padding: 16, gap: 8, paddingBottom: 110 }}>
          <Text style={s.leise}>{liste.length} {liste.length === 1 ? 'Übung' : 'Übungen'}</Text>
          {gruppen.map(({ m, us }) => (
            <View key={m.id} style={{ gap: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 }}>
                <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: C[m.farbe] }} />
                <Text style={s.h2}>{m.name}</Text><Text style={s.uInfo}>{us.length}</Text>
              </View>
              {us.map((u) => {
                const drin = schonDrin.includes(u.id), an = gewaehlt.includes(u.id);
                return (
                  <Pressable key={u.id} disabled={drin} onPress={() => umschalten(u.id)} style={[s.uZeile, an && { borderColor: C.gruen, backgroundColor: C.gruenH }]}>
                    <Bild u={u} w={76} />
                    <View style={{ flex: 1 }}>
                      <Text style={s.uName}>{u.name}</Text>
                      <Text style={s.uInfo}>{GERAETE[u.geraet]}{u.zeit ? ' · auf Zeit' : ''}</Text>
                    </View>
                    {drin ? <Text style={[s.uInfo, { color: C.gruenD }]}>im Plan</Text> : (
                      <Pop wert={an}><View style={[s.plus, an && { backgroundColor: C.gruen, borderColor: C.gruenD }]}><Text style={[s.plusText, an && { color: C.weiss }]}>{an ? '✓' : '+'}</Text></View></Pop>
                    )}
                  </Pressable>
                );
              })}
            </View>
          ))}
          {!liste.length && <Text style={s.leise}>Nichts gefunden. Probier „Brust“, „Kabel“ oder „Curls“.</Text>}
        </ScrollView>
        {gewaehlt.length > 0 && (
          <Einblenden style={s.unten} von={40}>
            <Knopf farbe="gruen" titel={`${gewaehlt.length} ${gewaehlt.length === 1 ? 'Übung' : 'Übungen'} hinzufügen`} onPress={() => { vibe('mittel'); hinzufuegen(gewaehlt); }} />
          </Einblenden>
        )}
      </SafeAreaView></SafeAreaProvider>
    </Modal>
  );
}

/* ---------- Trainingstag bearbeiten ---------- */
function Editor({ tagPlan, speichernTag, loeschen, zurueck }) {
  const [p, setP] = useState(tagPlan);
  const [bib, setBib] = useState(false);
  const setU = (i, k, v) => setP({ ...p, uebungen: p.uebungen.map((u, j) => (j === i ? { ...u, [k]: v } : u)) });
  return (
    <View style={{ flex: 1 }}>
      <View style={s.kopfzeile}><Pressable onPress={zurueck}><Text style={s.x}>‹</Text></Pressable><Text style={[s.h2, { flex: 1 }]}>Trainingstag</Text></View>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Text style={s.label}>NAME</Text>
        <View style={s.wrap}>
          {['Push', 'Pull', 'Beine', 'Oberkörper', 'Unterkörper', 'Ganzkörper', 'Cardio'].map((n) => <Chip key={n} text={n} an={p.name === n} onPress={() => setP({ ...p, name: n })} />)}
        </View>
        <TextInput value={p.name} onChangeText={(t) => setP({ ...p, name: t.slice(0, 20) })} placeholder="oder eigener Name" placeholderTextColor={C.bleistift} style={s.input} />
        <Text style={s.label}>AN WELCHEN TAGEN?</Text>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {TAGE.map((t, i) => {
            const an = p.tage.includes(i);
            return (
              <Pressable key={t} style={{ flex: 1 }} onPress={() => { ton('auswahl'); vibe(); setP({ ...p, tage: an ? p.tage.filter((x) => x !== i) : [...p.tage, i].sort() }); }}>
                <Pop wert={an}><View style={[s.tagKreis, an && { backgroundColor: C.pink, borderColor: C.pinkD }]}>
                  <Text style={[s.chipText, an && { color: C.weiss }]}>{t}</Text>
                </View></Pop>
              </Pressable>
            );
          })}
        </View>
        <Text style={s.label}>ÜBUNGEN ({p.uebungen.length})</Text>
        {p.uebungen.map((x, i) => {
          const u = uebung(x.uid);
          if (!u) return null;
          return (
            <Einblenden key={x.uid} style={s.zeile}>
              <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                <Bild u={u} w={70} />
                <View style={{ flex: 1 }}><Text style={s.uName}>{u.name}</Text><Text style={s.uInfo}>{muskel(u.muskel).name} · {GERAETE[u.geraet]}</Text></View>
                <Pressable onPress={() => { ton('tap'); setP({ ...p, uebungen: p.uebungen.filter((_, j) => j !== i) }); }}><Text style={[s.x, { fontSize: 20 }]}>✕</Text></Pressable>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                <View style={{ alignItems: 'center', gap: 4 }}><Text style={s.uInfo}>Sätze</Text><Stepper wert={x.saetze} setWert={(v) => setU(i, 'saetze', Math.max(1, v))} min={1} /></View>
                <View style={{ alignItems: 'center', gap: 4 }}><Text style={s.uInfo}>{u.zeit ? 'Sekunden' : 'Wdh.'}</Text><Stepper wert={x.wdh} setWert={(v) => setU(i, 'wdh', Math.max(1, v))} schritt={u.zeit ? 10 : 1} min={1} /></View>
                {!u.zeit && u.geraet !== 'kg' && <View style={{ alignItems: 'center', gap: 4 }}><Text style={s.uInfo}>kg</Text><Stepper wert={x.gewicht} setWert={(v) => setU(i, 'gewicht', v)} schritt={2.5} /></View>}
              </View>
            </Einblenden>
          );
        })}
        <Knopf hell titel="+ Übungen hinzufügen" onPress={() => setBib(true)} />
        <Knopf titel="Speichern" disabled={!p.name.trim() || !p.uebungen.length} onPress={() => { vibe('mittel'); speichernTag(p); }} />
        {loeschen && <Pressable onPress={loeschen}><Text style={[s.leise, { textAlign: 'center', color: C.pinkD }]}>Trainingstag löschen</Text></Pressable>}
      </ScrollView>
      <Bibliothek offen={bib} schliessen={() => setBib(false)} schonDrin={p.uebungen.map((x) => x.uid)}
        hinzufuegen={(ids) => { setP((q) => ({ ...q, uebungen: [...q.uebungen, ...ids.map((uid) => ({ uid, saetze: 3, wdh: uebung(uid).zeit ? 30 : 10, gewicht: 0 }))] })); setBib(false); }} />
    </View>
  );
}

/* ---------- Workout im Duolingo-Stil ---------- */
function Workout({ tagPlan, av, tonIstAn, tonUmschalten, fertig, abbrechen }) {
  const schritte = useMemo(() => tagPlan.uebungen.filter((x) => uebung(x.uid)).flatMap((x) => Array.from({ length: x.saetze }, (_, n) => ({ ...x, satz: n + 1 }))), [tagPlan]);
  const [i, setI] = useState(0);
  const [werte, setWerte] = useState(() => Object.fromEntries(tagPlan.uebungen.map((x) => [x.uid, { wdh: x.wdh, gewicht: x.gewicht }])));
  const [pause, setPause] = useState(0);
  const [fb, setFb] = useState(null);
  const startZeit = useRef(Date.now());
  const volumen = useRef(0);
  const fbA = useRef(new Animated.Value(0)).current;
  const pausePuls = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (pause <= 0) return;
    const t = setTimeout(() => {
      const n = pause - 1;
      if (n > 0 && n <= 3) { ton('piep'); vibe(); }
      if (n === 0) { ton('los'); vibe('mittel'); }
      pausePuls.setValue(1.18);
      Animated.spring(pausePuls, { toValue: 1, friction: 4, useNativeDriver: true }).start();
      setPause(n);
    }, 1000);
    return () => clearTimeout(t);
  }, [pause]);

  const x = schritte[i];
  const u = uebung(x.uid);
  const w = werte[x.uid];
  const geschafft = () => {
    if (fb) return;
    const letzterSatz = !schritte[i + 1] || schritte[i + 1].uid !== x.uid;
    ton(letzterSatz ? 'uebung' : 'satz'); vibe('mittel');
    volumen.current += (w.gewicht || 0) * (u.zeit ? 0 : w.wdh);
    setFb({ text: LOB[Math.floor(Math.random() * LOB.length)], sub: letzterSatz ? `${u.name} fertig!` : `Satz ${x.satz} von ${x.saetze} ✓` });
    fbA.setValue(0);
    Animated.spring(fbA, { toValue: 1, friction: 6, tension: 90, useNativeDriver: true }).start();
    setTimeout(() => {
      Animated.timing(fbA, { toValue: 0, duration: 180, useNativeDriver: true }).start(() => setFb(null));
      if (i + 1 >= schritte.length) {
        fertig({ saetze: schritte.length, uebungen: tagPlan.uebungen.length, kg: Math.round(volumen.current), minuten: Math.max(1, Math.round((Date.now() - startZeit.current) / 60000)) });
        return;
      }
      setI(i + 1);
      if (!letzterSatz) setPause(PAUSE);
    }, 1000);
  };
  const naechste = schritte[i + 1] && uebung(schritte[i + 1].uid);
  return (
    <View style={{ flex: 1 }}>
      <View style={[s.kopfzeile, { gap: 12 }]}>
        <Pressable onPress={abbrechen}><Text style={s.x}>✕</Text></Pressable>
        <View style={{ flex: 1 }}><Balken anteil={(i + (fb ? 1 : 0)) / schritte.length} /></View>
        <Pressable onPress={tonUmschalten}><Text style={{ fontSize: 20 }}>{tonIstAn ? '🔊' : '🔇'}</Text></Pressable>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14, alignItems: 'center', paddingBottom: 140 }}>
        <Einblenden key={x.uid} style={{ alignItems: 'center', gap: 10 }}>
          <Text style={s.label}>ÜBUNG {tagPlan.uebungen.findIndex((y) => y.uid === x.uid) + 1} VON {tagPlan.uebungen.length} · {GERAETE[u.geraet].toUpperCase()}</Text>
          <Text style={[s.h1, { textAlign: 'center' }]}>{u.name}</Text>
          <Bild u={u} w={260} anim />
        </Einblenden>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {Array.from({ length: x.saetze }, (_, n) => {
            const done = n < x.satz - 1 || (fb && n === x.satz - 1);
            return <Pop key={n} wert={done}><View style={[s.satzPunkt, done && { backgroundColor: C.gruen, borderColor: C.gruenD }, !done && n === x.satz - 1 && { borderColor: C.pink, borderWidth: 4 }]} /></Pop>;
          })}
        </View>
        <Pop wert={x.satz}><Text style={s.h2}>Satz {x.satz} von {x.saetze}</Text></Pop>
        <View style={{ flexDirection: 'row', gap: 16 }}>
          <View style={{ alignItems: 'center', gap: 4 }}><Text style={s.uInfo}>{u.zeit ? 'Sekunden' : 'Wiederholungen'}</Text><Stepper wert={w.wdh} setWert={(v) => setWerte({ ...werte, [x.uid]: { ...w, wdh: Math.max(1, v) } })} schritt={u.zeit ? 10 : 1} min={1} /></View>
          {!u.zeit && u.geraet !== 'kg' && <View style={{ alignItems: 'center', gap: 4 }}><Text style={s.uInfo}>Gewicht</Text><Stepper wert={w.gewicht} setWert={(v) => setWerte({ ...werte, [x.uid]: { ...w, gewicht: v } })} schritt={2.5} einheit=" kg" /></View>}
        </View>
        {naechste && <Text style={s.leise}>Danach: {schritte[i + 1].uid === x.uid ? `Satz ${schritte[i + 1].satz}` : naechste.name}</Text>}
      </ScrollView>
      <View style={s.unten}><Knopf farbe="gruen" leise titel="Satz geschafft" disabled={!!fb} onPress={geschafft} /></View>
      {fb && (
        <Animated.View style={[s.feedback, { transform: [{ translateY: fbA.interpolate({ inputRange: [0, 1], outputRange: [180, 0] }) }] }]}>
          <View style={s.feedbackHaken}><Text style={{ color: C.weiss, fontFamily: F.knopf, fontSize: 22 }}>✓</Text></View>
          <View><Text style={[s.h2, { color: C.gruenD }]}>{fb.text}</Text><Text style={[s.uInfo, { color: C.gruenD, fontSize: 14 }]}>{fb.sub}</Text></View>
        </Animated.View>
      )}
      <Modal visible={pause > 0} transparent animationType="fade">
        <View style={s.pauseHinter}>
          <Einblenden style={s.pauseKarte} von={30}>
            <Atmen><Av a={av} w={110} /></Atmen>
            <Text style={s.h2}>Pause</Text>
            <Animated.Text style={[s.h1, { fontSize: 60, color: pause <= 3 ? C.pinkD : C.blauD, transform: [{ scale: pausePuls }] }]}>{pause}</Animated.Text>
            <View style={{ alignSelf: 'stretch' }}><Balken anteil={pause / PAUSE} farbe="blau" /></View>
            <Text style={s.leise}>Atmen, trinken, gleich geht's weiter.</Text>
            <Text style={s.uInfo}>Gleich: {u.name}, Satz {x.satz}</Text>
            <View style={{ alignSelf: 'stretch' }}><Knopf hell titel="Überspringen" onPress={() => setPause(0)} /></View>
          </Einblenden>
        </View>
      </Modal>
    </View>
  );
}

/* ---------- Feier mit Konfetti ---------- */
const KONFETTI_FARBEN = ['pink', 'gelb', 'blau', 'gruen', 'lila', 'orange'];
function Konfetti() {
  const { width, height } = Dimensions.get('window');
  const teile = useMemo(() => Array.from({ length: 36 }, (_, i) => ({
    x: Math.random() * width, verz: Math.random() * 500, dauer: 1800 + Math.random() * 1400,
    farbe: C[KONFETTI_FARBEN[i % 6]], rund: i % 3 === 0, gr: 7 + Math.random() * 7, dreh: (Math.random() * 2 - 1) * 720, a: new Animated.Value(0),
  })), []);
  useEffect(() => {
    Animated.parallel(teile.map((t) => Animated.timing(t.a, { toValue: 1, duration: t.dauer, delay: t.verz, easing: Easing.in(Easing.quad), useNativeDriver: true }))).start();
  }, []);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {teile.map((t, i) => (
        <Animated.View key={i} style={{
          position: 'absolute', left: t.x, top: -20, width: t.gr, height: t.rund ? t.gr : t.gr * 1.6, borderRadius: t.rund ? t.gr : 2, backgroundColor: t.farbe,
          transform: [{ translateY: t.a.interpolate({ inputRange: [0, 1], outputRange: [0, height + 40] }) }, { rotate: t.a.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${t.dreh}deg`] }) }],
        }} />
      ))}
    </View>
  );
}
function Feier({ daten, av, streak, onClose }) {
  const y = useRef(new Animated.Value(0)).current;
  const sc = useRef(new Animated.Value(1)).current;
  const txt = useRef(new Animated.Value(0)).current;
  const boxen = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!daten) return;
    y.setValue(0); sc.setValue(1); txt.setValue(0); boxen.setValue(0);
    vibe('erfolg'); ton('feier');
    const t = setTimeout(() => ton('sprung'), 180);
    Animated.sequence([
      Animated.timing(sc, { toValue: 0.86, duration: 160, useNativeDriver: true }),
      Animated.parallel([Animated.timing(sc, { toValue: 1.08, duration: 200, useNativeDriver: true }), Animated.timing(y, { toValue: -90, duration: 300, easing: Easing.out(Easing.cubic), useNativeDriver: true })]),
      Animated.timing(y, { toValue: 0, duration: 260, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
      Animated.timing(sc, { toValue: 0.84, duration: 80, useNativeDriver: true }),
      Animated.spring(sc, { toValue: 1, friction: 3, useNativeDriver: true }),
    ]).start();
    Animated.timing(txt, { toValue: 1, duration: 420, delay: 600, easing: Easing.out(Easing.back(2.2)), useNativeDriver: true }).start();
    Animated.timing(boxen, { toValue: 1, duration: 420, delay: 1000, easing: Easing.out(Easing.back(1.6)), useNativeDriver: true }).start();
    return () => clearTimeout(t);
  }, [daten]);
  if (!daten) return null;
  const box = (wert, nach, label, farbe) => (
    <View style={[s.statBox, { borderColor: C[farbe] }]}>
      <Text style={[s.statLabel, { backgroundColor: C[farbe] }]}>{label}</Text>
      <Zaehler ziel={wert} nach={nach} style={[s.h2, { color: C[farbe + 'D'], paddingVertical: 6 }]} />
    </View>
  );
  return (
    <Modal visible animationType="fade" onRequestClose={onClose}>
      <SafeAreaProvider><SafeAreaView style={[s.screen, { alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 }]}>
        <Animated.Text style={[s.geschafft, { transform: [{ scale: txt }] }]}>Geschafft!</Animated.Text>
        <Animated.View style={{ transform: [{ translateY: y }, { scaleY: sc }] }}><Av a={av} w={200} /></Animated.View>
        <Text style={s.h1}>🔥 {streak} {streak === 1 ? 'Tag' : 'Tage'} Streak</Text>
        <Animated.View style={{ flexDirection: 'row', gap: 8, opacity: boxen, transform: [{ scale: boxen }] }}>
          {box(daten.saetze, '', 'SÄTZE', 'gelb')}{box(daten.minuten, ' min', 'ZEIT', 'blau')}{box(daten.kg, ' kg', 'BEWEGT', 'gruen')}
        </Animated.View>
        <Text style={[s.leise, { textAlign: 'center' }]}>Stark. Leg das Handy weg und trink was.</Text>
        <View style={{ alignSelf: 'stretch' }}><Knopf titel="Weiter" onPress={onClose} /></View>
        <Konfetti />
      </SafeAreaView></SafeAreaProvider>
    </Modal>
  );
}

/* ---------- App ---------- */
function Rahmen({ children }) {
  return <SafeAreaProvider><SafeAreaView style={s.screen} edges={['top', 'left', 'right']}><StatusBar style="dark" />{children}</SafeAreaView></SafeAreaProvider>;
}

export default function App() {
  const [fonts] = useFonts({ Fredoka_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold, Nunito_900Black });
  const [st, setSt] = useState(null);
  const [tab, setTab] = useState('heute');
  const [ansicht, setAnsicht] = useState(null);
  const [feier, setFeier] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((r) => { const n = r ? { ...neuerStand(), ...JSON.parse(r) } : neuerStand(); tonAn(n.ton !== false); setSt(n); }).catch(() => setSt(neuerStand()));
  }, []);
  const speichern = (neu) => { setSt(neu); AsyncStorage.setItem(KEY, JSON.stringify(neu)).catch(() => {}); };
  if (!fonts || !st) return <View style={{ flex: 1, backgroundColor: C.creme }} />;

  const tonUmschalten = () => { const an = st.ton === false; tonAn(an); speichern({ ...st, ton: an }); if (an) ton('auswahl'); };
  const tag = tag0 + (st.extra || 0);
  const wt = wochentag(tag);
  const geplant = (d) => st.plan.some((p) => p.tage.includes(wochentag(d)));
  const okTag = (d) => !!st.log[d] || !geplant(d);
  let streak = 0;
  if (st.erster != null) { let d = st.log[tag] ? tag : tag - 1; while (d >= st.erster && okTag(d)) { if (st.log[d]) streak++; d--; } }
  const heutePlan = st.plan.filter((p) => p.tage.includes(wt));
  const erledigt = st.log[tag];

  if (!st.start || ansicht?.art === 'charakter') {
    return <Rahmen><Einblenden style={{ flex: 1 }}><Baukasten st={st} titel={st.start ? 'Charakter ändern' : 'Erstelle deinen Charakter'} fertig={(n) => { ton('satz'); speichern({ ...n, start: true, erster: n.erster ?? tag }); setAnsicht(null); }} /></Einblenden></Rahmen>;
  }
  if (ansicht?.art === 'editor') {
    const neu = ansicht.index == null;
    return (
      <Rahmen><Einblenden style={{ flex: 1 }}>
        <Editor tagPlan={neu ? ansicht.vorlage : st.plan[ansicht.index]} zurueck={() => setAnsicht(null)}
          speichernTag={(p) => { ton('satz'); const plan = neu ? [...st.plan, p] : st.plan.map((q, j) => (j === ansicht.index ? p : q)); speichern({ ...st, plan }); setAnsicht(null); }}
          loeschen={neu ? null : () => { speichern({ ...st, plan: st.plan.filter((_, j) => j !== ansicht.index) }); setAnsicht(null); }} />
      </Einblenden></Rahmen>
    );
  }
  if (ansicht?.art === 'workout') {
    return (
      <Rahmen><Einblenden style={{ flex: 1 }}>
        <Workout tagPlan={ansicht.plan} av={st.av} tonIstAn={st.ton !== false} tonUmschalten={tonUmschalten} abbrechen={() => setAnsicht(null)}
          fertig={(d) => { const neu = { ...st, log: { ...st.log, [tag]: { ...d, name: ansicht.plan.name } } }; speichern(neu); setAnsicht(null); setFeier(d); }} />
      </Einblenden></Rahmen>
    );
  }

  const gesamt = Object.values(st.log).reduce((a, l) => ({ w: a.w + 1, s: a.s + l.saetze, kg: a.kg + l.kg }), { w: 0, s: 0, kg: 0 });

  return (
    <Rahmen>
      <View style={s.kopf}>
        <Pop wert={streak}><Text style={s.stat}>🔥 {streak}</Text></Pop>
        <Pop wert={gesamt.w}><Text style={[s.stat, { color: C.gelbD }]}>💪 {gesamt.w}</Text></Pop>
        <Pressable onPress={() => { ton('tap'); speichern({ ...st, extra: (st.extra || 0) + 1 }); }} style={s.test}><Text style={s.testText}>Nächster Tag ›</Text></Pressable>
      </View>

      <Einblenden key={tab + tag} style={{ flex: 1 }}>
        {tab === 'heute' && (
          <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
            <View style={s.buehne}>
              <View style={{ marginBottom: -8 }}><Atmen><Av a={st.av} w={120} /></Atmen></View>
              <Pop wert={tag} style={{ flex: 1 }}><View style={s.blase}><Text style={s.blaseText}>
                {erledigt ? `${erledigt.name} erledigt! Ruh dich aus, ${st.name}.` : heutePlan.length ? `Heute ist ${heutePlan[0].name}-Tag. Los geht's, ${st.name}!` : st.plan.length ? 'Heute ist Ruhetag. Erholung macht stark.' : 'Erstell deinen ersten Trainingsplan!'}
              </Text></View></Pop>
            </View>
            <View style={s.woche}>
              {TAGE.map((t, i) => {
                const d = tag - wt + i, g = st.plan.some((p) => p.tage.includes(i)), done = !!st.log[d];
                return (
                  <View key={t} style={{ alignItems: 'center', gap: 4 }}>
                    <Text style={[s.uInfo, i === wt && { color: C.pinkD }]}>{t}</Text>
                    <View style={[s.wocheKreis, g && { borderColor: C.pink }, done && { backgroundColor: C.gruen, borderColor: C.gruenD }, i === wt && !done && { borderWidth: 4 }]}><Text style={{ color: C.weiss, fontFamily: F.knopf }}>{done ? '✓' : ''}</Text></View>
                  </View>
                );
              })}
            </View>
            {heutePlan.map((p, k) => (
              <View key={k} style={s.karte}>
                <Text style={s.label}>HEUTE · {p.uebungen.length} ÜBUNGEN · {p.uebungen.reduce((n, x) => n + x.saetze, 0)} SÄTZE</Text>
                <Text style={s.h1}>{p.name}</Text>
                <View style={s.wrap}>
                  {p.uebungen.map((x, j) => { const u = uebung(x.uid); return u ? <View key={j} style={{ alignItems: 'center', width: 92 }}><Bild u={u} w={84} /><Text style={[s.uInfo, { textAlign: 'center' }]} numberOfLines={2}>{u.name}</Text></View> : null; })}
                </View>
                <Knopf farbe={erledigt ? 'blau' : 'pink'} titel={erledigt ? 'Nochmal trainieren' : 'Workout starten'} onPress={() => { vibe('mittel'); setAnsicht({ art: 'workout', plan: p }); }} />
              </View>
            ))}
            {!heutePlan.length && st.plan.length > 0 && (
              <View style={s.karte}><Text style={s.label}>TROTZDEM TRAINIEREN?</Text>
                {st.plan.map((p, k) => <Knopf key={k} hell titel={p.name} onPress={() => setAnsicht({ art: 'workout', plan: p })} />)}
              </View>
            )}
            {!st.plan.length && <Knopf titel="Plan erstellen" onPress={() => setTab('plan')} />}
          </ScrollView>
        )}

        {tab === 'plan' && (
          <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
            <Text style={s.h1}>Dein Plan</Text>
            {st.plan.map((p, i) => (
              <Pressable key={i} onPress={() => { ton('tap'); setAnsicht({ art: 'editor', index: i }); }} style={s.karte}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}><Text style={[s.h2, { flex: 1 }]}>{p.name}</Text><Text style={s.uInfo}>bearbeiten ›</Text></View>
                <View style={{ flexDirection: 'row', gap: 4 }}>{TAGE.map((t, j) => <View key={t} style={[s.miniTag, p.tage.includes(j) && { backgroundColor: C.pink }]}><Text style={[s.miniTagText, p.tage.includes(j) && { color: C.weiss }]}>{t}</Text></View>)}</View>
                <Text style={s.uInfo}>{p.uebungen.map((x) => uebung(x.uid)?.name).filter(Boolean).join(' · ')}</Text>
              </Pressable>
            ))}
            <Text style={s.label}>NEUER TRAININGSTAG</Text>
            <View style={s.wrap}>
              {VORLAGEN.map((v) => <Chip key={v.name} text={`${v.name} (Vorlage)`} farbe={v.farbe} onPress={() => setAnsicht({ art: 'editor', vorlage: { name: v.name, tage: [], uebungen: v.uebungen } })} />)}
            </View>
            <Knopf hell titel="+ Leerer Trainingstag" onPress={() => setAnsicht({ art: 'editor', vorlage: { name: '', tage: [wt], uebungen: [] } })} />
            <Text style={[s.leise, { fontSize: 12 }]}>{UEBUNGEN.length} Übungen mit Bild: Maschine, Kurzhantel, Langhantel, Kabelzug, Körpergewicht, Kettlebell, Band und Cardio.</Text>
          </ScrollView>
        )}

        {tab === 'ich' && (
          <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
            <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
              <View style={[s.buehne, { width: 110, height: 130, minHeight: 130, alignItems: 'center' }]}><Atmen><Av a={st.av} w={96} /></Atmen></View>
              <View style={{ flex: 1 }}><Text style={s.h1}>{st.name}</Text><Text style={s.leise}>🔥 {streak} Tage Streak</Text></View>
            </View>
            <Knopf hell titel="Charakter ändern" onPress={() => setAnsicht({ art: 'charakter' })} />
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {[[gesamt.w, 'Workouts', 'pink'], [gesamt.s, 'Sätze', 'gelb'], [gesamt.kg, 'kg bewegt', 'gruen']].map(([w, l, f]) => (
                <View key={l} style={[s.karte, { flex: 1, alignItems: 'center' }]}><Zaehler ziel={w} style={[s.h2, { color: C[f + 'D'] }]} /><Text style={s.uInfo}>{l}</Text></View>
              ))}
            </View>
            <Pressable onPress={tonUmschalten} style={[s.karte, { flexDirection: 'row', alignItems: 'center' }]}>
              <Text style={[s.uName, { flex: 1, fontSize: 16 }]}>{st.ton !== false ? '🔊' : '🔇'}  Soundeffekte</Text>
              <View style={[s.schalter, st.ton !== false && { backgroundColor: C.gruen }]}><View style={[s.schalterKnopf, st.ton !== false && { alignSelf: 'flex-end' }]} /></View>
            </Pressable>
            <Pressable onPress={() => speichern(neuerStand())}><Text style={[s.leise, { textAlign: 'center', textDecorationLine: 'underline', fontSize: 12 }]}>Alles zurücksetzen (Test)</Text></Pressable>
          </ScrollView>
        )}
      </Einblenden>

      <SafeAreaView edges={['bottom']} style={s.tabs}>
        {[['heute', 'Heute', '🏠'], ['plan', 'Plan', '📋'], ['ich', 'Ich', '🙂']].map(([id, n, i]) => (
          <Pressable key={id} onPress={() => { ton('tap'); vibe(); setTab(id); }} style={[s.tab, tab === id && { backgroundColor: C.pinkH }]}>
            <Pop wert={tab === id}><Text style={{ fontSize: 20, textAlign: 'center' }}>{i}</Text></Pop><Text style={[s.tabText, tab === id && { color: C.pinkD }]}>{n}</Text>
          </Pressable>
        ))}
      </SafeAreaView>
      <Feier daten={feier} av={st.av} streak={streak} onClose={() => setFeier(null)} />
    </Rahmen>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.creme },
  kopf: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 2, borderBottomColor: C.cremeD },
  kopfzeile: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 10 },
  x: { fontFamily: F.knopf, fontSize: 26, color: C.bleistift, paddingHorizontal: 4 },
  stat: { fontFamily: F.knopf, fontSize: 18, color: C.orangeD },
  test: { marginLeft: 'auto', borderWidth: 2, borderStyle: 'dashed', borderColor: C.bleistift, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6 },
  testText: { fontFamily: F.knopf, fontSize: 12, color: C.graphit },
  h1: { fontFamily: F.head, fontSize: 26, color: C.tusche },
  h2: { fontFamily: F.head, fontSize: 20, color: C.tusche },
  leise: { fontFamily: F.text, fontSize: 15, color: C.graphit, lineHeight: 21 },
  label: { fontFamily: F.knopf, fontSize: 12, letterSpacing: 1.2, color: C.graphit },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  knopf: { borderRadius: 16, paddingVertical: 15, paddingHorizontal: 18, alignItems: 'center' },
  knopfText: { fontFamily: F.knopf, fontSize: 16, letterSpacing: 1 },
  chip: { backgroundColor: C.weiss, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 4, borderRadius: 99, paddingHorizontal: 14, paddingVertical: 8 },
  chipText: { fontFamily: F.textX, fontSize: 14, color: C.tusche },
  input: { fontFamily: F.textX, fontSize: 16, color: C.tusche, backgroundColor: C.weiss, borderWidth: 2, borderColor: C.radiergummi, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12 },
  suche: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.weiss, borderWidth: 2, borderColor: C.radiergummi, borderRadius: 14, paddingHorizontal: 12 },
  sucheInput: { flex: 1, outlineWidth: 0, fontFamily: F.textX, fontSize: 16, color: C.tusche, paddingVertical: 12 },
  buehne: { backgroundColor: C.pinkH, borderRadius: 24, minHeight: 150, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', padding: 8 },
  raster: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opt: { width: '23%', aspectRatio: 1, backgroundColor: C.weiss, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 4, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  blase: { backgroundColor: C.weiss, borderRadius: 16, padding: 12, marginBottom: 24, marginLeft: 6 },
  blaseText: { fontFamily: F.textX, fontSize: 14, color: C.tusche },
  karte: { backgroundColor: C.weiss, borderRadius: 20, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 5, padding: 14, gap: 10 },
  balken: { height: 16, borderRadius: 99, backgroundColor: C.radiergummi, overflow: 'hidden' },
  balkenFill: { height: '100%', borderRadius: 99, overflow: 'hidden' },
  balkenGlanz: { position: 'absolute', left: 8, right: 8, top: 3, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.35)' },
  woche: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: C.weiss, borderRadius: 20, borderWidth: 2, borderColor: C.radiergummi, padding: 12 },
  wocheKreis: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: C.radiergummi, alignItems: 'center', justifyContent: 'center' },
  tagKreis: { aspectRatio: 1, borderRadius: 99, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 4, backgroundColor: C.weiss, alignItems: 'center', justifyContent: 'center' },
  miniTag: { flex: 1, borderRadius: 8, backgroundColor: C.cremeD, paddingVertical: 3, alignItems: 'center' },
  miniTagText: { fontFamily: F.knopf, fontSize: 11, color: C.graphit },
  zeile: { backgroundColor: C.weiss, borderRadius: 18, borderWidth: 2, borderColor: C.radiergummi, padding: 10, gap: 8 },
  uZeile: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.weiss, borderRadius: 18, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 4, padding: 8 },
  plus: { width: 38, height: 38, borderRadius: 19, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 4, alignItems: 'center', justifyContent: 'center', backgroundColor: C.weiss },
  plusText: { fontFamily: F.knopf, fontSize: 20, color: C.tusche, marginTop: -2 },
  uName: { fontFamily: F.knopf, fontSize: 14, color: C.tusche },
  uInfo: { fontFamily: F.text, fontSize: 12, color: C.graphit },
  stepper: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.cremeD, borderRadius: 14 },
  stepBtn: { width: 30, height: 36, alignItems: 'center', justifyContent: 'center' },
  stepTxt: { fontFamily: F.knopf, fontSize: 20, color: C.tusche },
  stepWert: { fontFamily: F.knopf, fontSize: 16, color: C.tusche, minWidth: 38, textAlign: 'center' },
  satzPunkt: { width: 22, height: 22, borderRadius: 11, borderWidth: 3, borderColor: C.radiergummi, backgroundColor: C.weiss },
  unten: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 16, paddingBottom: 24, backgroundColor: C.creme, borderTopWidth: 2, borderTopColor: C.cremeD },
  feedback: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: C.gruenH, padding: 20, paddingBottom: 36, flexDirection: 'row', alignItems: 'center', gap: 14, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  feedbackHaken: { width: 46, height: 46, borderRadius: 23, backgroundColor: C.gruen, alignItems: 'center', justifyContent: 'center' },
  pauseHinter: { flex: 1, backgroundColor: 'rgba(60,60,60,0.45)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  pauseKarte: { backgroundColor: C.creme, borderRadius: 28, padding: 20, alignItems: 'center', gap: 8, alignSelf: 'stretch' },
  statBox: { borderWidth: 2, borderRadius: 14, overflow: 'hidden', minWidth: 90, alignItems: 'center' },
  statLabel: { fontFamily: F.knopf, fontSize: 11, color: C.tusche, alignSelf: 'stretch', textAlign: 'center', paddingVertical: 3 },
  geschafft: { fontFamily: F.head, fontSize: 44, color: C.gruen },
  schalter: { width: 52, height: 30, borderRadius: 15, backgroundColor: C.radiergummi, padding: 3 },
  schalterKnopf: { width: 24, height: 24, borderRadius: 12, backgroundColor: C.weiss },
  tabs: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: C.weiss, borderTopWidth: 2, borderTopColor: C.cremeD, paddingTop: 6 },
  tab: { alignItems: 'center', paddingHorizontal: 18, paddingVertical: 4, borderRadius: 14, marginBottom: 4 },
  tabText: { fontFamily: F.knopf, fontSize: 11, color: C.bleistift },
});
