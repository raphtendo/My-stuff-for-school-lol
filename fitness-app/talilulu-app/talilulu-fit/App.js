import { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Animated, Easing, TextInput, Modal } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { SvgXml } from 'react-native-svg';
import { useFonts, Fredoka_600SemiBold } from '@expo-google-fonts/fredoka';
import { Nunito_700Bold, Nunito_800ExtraBold, Nunito_900Black } from '@expo-google-fonts/nunito';
import { C, F } from './src/farben';
import { OPT, NAMES, randomAv, validAv, avatar } from './src/avatar';
import { UEBUNGEN, MUSKELN, GERAETE, VORLAGEN, uebung, muskel, geraetBild } from './src/uebungen';

const KEY = 'talilulu-fitness-v2';
const TAGE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const PAUSE = 60;
const tag0 = Math.floor(Date.now() / 86400000);
const wochentag = (tag) => (new Date(tag * 86400000).getUTCDay() + 6) % 7;
const vibe = (t = 'leicht') => {
  const H = Haptics;
  (t === 'erfolg' ? H.notificationAsync(H.NotificationFeedbackType.Success) : H.impactAsync(t === 'mittel' ? H.ImpactFeedbackStyle.Medium : H.ImpactFeedbackStyle.Light)).catch(() => {});
};
const neuerStand = () => ({ start: false, name: '', av: randomAv(), plan: [], log: {}, extra: 0, erster: null });
const Av = ({ a, w }) => <SvgXml xml={avatar(a, { w })} width={w} height={w * 1.25} />;
const Bild = ({ u, w }) => <SvgXml xml={geraetBild(u.geraet, u.muskel, w)} width={w} height={w * 0.75} />;

/* ---------- Bausteine ---------- */
function Knopf({ titel, onPress, farbe = 'pink', hell, disabled, klein }) {
  const bg = disabled ? C.radiergummi : hell ? C.weiss : C[farbe];
  const kante = disabled ? C.bleistift : hell ? C.radiergummi : C[farbe + 'D'];
  const schrift = disabled ? C.graphit : hell ? C.tusche : ['gelb', 'blau', 'gruen', 'orange'].includes(farbe) ? C.tusche : C.weiss;
  return (
    <Pressable onPress={onPress} disabled={disabled}>
      {({ pressed }) => (
        <View style={[s.knopf, klein && { paddingVertical: 10, paddingHorizontal: 14 }, { backgroundColor: bg, borderBottomColor: kante, borderBottomWidth: pressed ? 0 : 5, marginTop: pressed ? 5 : 0 }, hell && { borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: pressed ? 2 : 5 }]}>
          <Text style={[s.knopfText, klein && { fontSize: 13 }, { color: schrift }]}>{titel.toUpperCase()}</Text>
        </View>
      )}
    </Pressable>
  );
}
function Chip({ text, an, onPress, farbe = 'pink' }) {
  return (
    <Pressable onPress={onPress} style={[s.chip, an && { backgroundColor: C[farbe], borderColor: C[farbe], borderBottomColor: C[farbe + 'D'] }]}>
      <Text style={[s.chipText, an && { color: ['gelb', 'blau', 'gruen', 'orange'].includes(farbe) ? C.tusche : C.weiss }]}>{text}</Text>
    </Pressable>
  );
}
function Stepper({ wert, setWert, schritt = 1, min = 0, einheit = '' }) {
  return (
    <View style={s.stepper}>
      <Pressable onPress={() => { vibe(); setWert(Math.max(min, +(wert - schritt).toFixed(1))); }} style={s.stepBtn}><Text style={s.stepTxt}>−</Text></Pressable>
      <Text style={s.stepWert}>{wert}{einheit}</Text>
      <Pressable onPress={() => { vibe(); setWert(+(wert + schritt).toFixed(1)); }} style={s.stepBtn}><Text style={s.stepTxt}>+</Text></Pressable>
    </View>
  );
}
function Balken({ anteil, farbe = 'gruen' }) {
  return <View style={s.balken}><View style={[s.balkenFill, { width: `${Math.min(100, anteil * 100)}%`, backgroundColor: C[farbe] }]} /></View>;
}

/* ---------- Charakter-Baukasten ---------- */
function Baukasten({ st, speichern, fertig, titel }) {
  const [kat, setKat] = useState('haut');
  const [av, setAv] = useState(validAv(st.av));
  const [name, setName] = useState(st.name || '');
  const farbe = ['haut', 'haarfarbe', 'oberteil'].includes(kat);
  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={s.h1}>{titel}</Text>
      <View style={s.buehne}>
        <Av a={av} w={150} />
        <View style={{ position: 'absolute', right: 12, top: 12 }}><Knopf klein hell titel="Zufall" onPress={() => { vibe(); setAv(randomAv()); }} /></View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {Object.keys(OPT).map((k) => <Chip key={k} text={NAMES[k]} an={k === kat} onPress={() => setKat(k)} />)}
      </ScrollView>
      <View style={s.raster}>
        {OPT[kat].map((v) => (
          <Pressable key={v} onPress={() => { vibe(); setAv({ ...av, [kat]: v }); }} style={[s.opt, av[kat] === v && { borderColor: C.pink, backgroundColor: C.pinkH }]}>
            {farbe ? <View style={{ width: '80%', height: '80%', borderRadius: 12, backgroundColor: v, borderWidth: 2, borderColor: C.radiergummi }} /> : <Av a={{ ...av, [kat]: v }} w={54} />}
          </Pressable>
        ))}
      </View>
      <Text style={s.label}>DEIN NAME</Text>
      <TextInput value={name} onChangeText={(t) => setName(t.slice(0, 20))} placeholder="z. B. Raphi" placeholderTextColor={C.bleistift} style={s.input} />
      <Knopf titel={st.start ? 'Speichern' : "Los geht's"} disabled={name.trim().length < 2} onPress={() => { vibe('mittel'); fertig({ ...st, av, name: name.trim() }); }} />
    </ScrollView>
  );
}

/* ---------- Übungs-Bibliothek ---------- */
function Bibliothek({ offen, schliessen, waehlen, schonDrin }) {
  const [filter, setFilter] = useState('alle');
  const [suche, setSuche] = useState('');
  const liste = useMemo(() => UEBUNGEN.filter((u) => (filter === 'alle' || u.muskel === filter) && u.name.toLowerCase().includes(suche.toLowerCase())), [filter, suche]);
  return (
    <Modal visible={offen} animationType="slide" onRequestClose={schliessen}>
      <SafeAreaView style={s.screen}>
        <View style={s.kopfzeile}><Pressable onPress={schliessen}><Text style={s.x}>✕</Text></Pressable><Text style={[s.h2, { flex: 1 }]}>Übung hinzufügen</Text></View>
        <View style={{ paddingHorizontal: 16, gap: 10 }}>
          <TextInput value={suche} onChangeText={setSuche} placeholder="Suchen, z. B. Curls" placeholderTextColor={C.bleistift} style={s.input} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            <Chip text="Alle" an={filter === 'alle'} onPress={() => setFilter('alle')} farbe="orange" />
            {MUSKELN.map((m) => <Chip key={m.id} text={m.name} an={filter === m.id} onPress={() => setFilter(m.id)} farbe={m.farbe} />)}
          </ScrollView>
        </View>
        <ScrollView contentContainerStyle={{ padding: 16, flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {liste.map((u) => {
            const drin = schonDrin.includes(u.id);
            return (
              <Pressable key={u.id} onPress={() => { vibe(); waehlen(u.id); }} style={[s.uKarte, drin && { borderColor: C.gruen }]}>
                <Bild u={u} w={140} />
                <Text style={s.uName} numberOfLines={2}>{u.name}</Text>
                <Text style={s.uInfo}>{muskel(u.muskel).name} · {GERAETE[u.geraet]}</Text>
                {drin && <Text style={[s.uInfo, { color: C.gruenD }]}>✓ im Plan</Text>}
              </Pressable>
            );
          })}
          {!liste.length && <Text style={s.leise}>Nichts gefunden.</Text>}
        </ScrollView>
      </SafeAreaView>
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
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {['Push', 'Pull', 'Beine', 'Oberkörper', 'Unterkörper', 'Ganzkörper', 'Cardio'].map((n) => <Chip key={n} text={n} an={p.name === n} onPress={() => setP({ ...p, name: n })} />)}
        </View>
        <TextInput value={p.name} onChangeText={(t) => setP({ ...p, name: t.slice(0, 20) })} placeholder="oder eigener Name" placeholderTextColor={C.bleistift} style={s.input} />
        <Text style={s.label}>AN WELCHEN TAGEN?</Text>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {TAGE.map((t, i) => {
            const an = p.tage.includes(i);
            return (
              <Pressable key={t} onPress={() => { vibe(); setP({ ...p, tage: an ? p.tage.filter((x) => x !== i) : [...p.tage, i].sort() }); }} style={[s.tagKreis, an && { backgroundColor: C.pink, borderColor: C.pinkD }]}>
                <Text style={[s.chipText, an && { color: C.weiss }]}>{t}</Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={s.label}>ÜBUNGEN ({p.uebungen.length})</Text>
        {p.uebungen.map((x, i) => {
          const u = uebung(x.uid);
          if (!u) return null;
          return (
            <View key={x.uid + i} style={s.zeile}>
              <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                <Bild u={u} w={70} />
                <View style={{ flex: 1 }}><Text style={s.uName}>{u.name}</Text><Text style={s.uInfo}>{muskel(u.muskel).name} · {GERAETE[u.geraet]}</Text></View>
                <Pressable onPress={() => setP({ ...p, uebungen: p.uebungen.filter((_, j) => j !== i) })}><Text style={[s.x, { fontSize: 20 }]}>✕</Text></Pressable>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                <View style={{ alignItems: 'center', gap: 4 }}><Text style={s.uInfo}>Sätze</Text><Stepper wert={x.saetze} setWert={(v) => setU(i, 'saetze', Math.max(1, v))} min={1} /></View>
                <View style={{ alignItems: 'center', gap: 4 }}><Text style={s.uInfo}>{u.zeit ? 'Sekunden' : 'Wdh.'}</Text><Stepper wert={x.wdh} setWert={(v) => setU(i, 'wdh', Math.max(1, v))} schritt={u.zeit ? 10 : 1} min={1} /></View>
                {!u.zeit && u.geraet !== 'kg' && <View style={{ alignItems: 'center', gap: 4 }}><Text style={s.uInfo}>kg</Text><Stepper wert={x.gewicht} setWert={(v) => setU(i, 'gewicht', v)} schritt={2.5} /></View>}
              </View>
            </View>
          );
        })}
        <Knopf hell titel="+ Übung hinzufügen" onPress={() => setBib(true)} />
        <Knopf titel="Speichern" disabled={!p.name.trim() || !p.uebungen.length} onPress={() => { vibe('mittel'); speichernTag(p); }} />
        {loeschen && <Pressable onPress={loeschen}><Text style={[s.leise, { textAlign: 'center', color: C.pinkD }]}>Trainingstag löschen</Text></Pressable>}
      </ScrollView>
      <Bibliothek offen={bib} schliessen={() => setBib(false)} schonDrin={p.uebungen.map((x) => x.uid)}
        waehlen={(uid) => { const u = uebung(uid); setP((q) => ({ ...q, uebungen: [...q.uebungen, { uid, saetze: 3, wdh: u.zeit ? 30 : 10, gewicht: 0 }] })); setBib(false); }} />
    </View>
  );
}

/* ---------- Workout im Duolingo-Stil ---------- */
function Workout({ tagPlan, av, fertig, abbrechen }) {
  const schritte = useMemo(() => tagPlan.uebungen.flatMap((x) => Array.from({ length: x.saetze }, (_, n) => ({ ...x, satz: n + 1 }))), [tagPlan]);
  const [i, setI] = useState(0);
  const [werte, setWerte] = useState(() => Object.fromEntries(tagPlan.uebungen.map((x) => [x.uid, { wdh: x.wdh, gewicht: x.gewicht }])));
  const [pause, setPause] = useState(0);
  const startZeit = useRef(Date.now());
  const volumen = useRef(0);
  const pop = useRef(new Animated.Value(1)).current;
  useEffect(() => { if (pause <= 0) return; const t = setTimeout(() => setPause(pause - 1), 1000); return () => clearTimeout(t); }, [pause]);
  const x = schritte[i];
  const u = uebung(x.uid);
  const w = werte[x.uid];
  const geschafft = () => {
    vibe('mittel');
    volumen.current += (w.gewicht || 0) * (u.zeit ? 0 : w.wdh);
    Animated.sequence([Animated.timing(pop, { toValue: 1.12, duration: 120, useNativeDriver: true }), Animated.spring(pop, { toValue: 1, friction: 3, useNativeDriver: true })]).start();
    if (i + 1 >= schritte.length) { fertig({ saetze: schritte.length, uebungen: tagPlan.uebungen.length, kg: Math.round(volumen.current), minuten: Math.max(1, Math.round((Date.now() - startZeit.current) / 60000)) }); return; }
    setI(i + 1);
    if (schritte[i + 1].uid === x.uid) setPause(PAUSE);
  };
  const naechste = schritte[i + 1] && uebung(schritte[i + 1].uid);
  return (
    <View style={{ flex: 1 }}>
      <View style={[s.kopfzeile, { gap: 12 }]}>
        <Pressable onPress={abbrechen}><Text style={s.x}>✕</Text></Pressable>
        <View style={{ flex: 1 }}><Balken anteil={i / schritte.length} /></View>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14, alignItems: 'center' }}>
        <Text style={s.label}>{muskel(u.muskel).name.toUpperCase()} · {GERAETE[u.geraet].toUpperCase()}</Text>
        <Text style={[s.h1, { textAlign: 'center' }]}>{u.name}</Text>
        <Animated.View style={{ transform: [{ scale: pop }] }}><Bild u={u} w={240} /></Animated.View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {Array.from({ length: x.saetze }, (_, n) => <View key={n} style={[s.satzPunkt, n < x.satz - 1 && { backgroundColor: C.gruen, borderColor: C.gruenD }, n === x.satz - 1 && { borderColor: C.pink, borderWidth: 4 }]} />)}
        </View>
        <Text style={s.h2}>Satz {x.satz} von {x.saetze}</Text>
        <View style={{ flexDirection: 'row', gap: 16 }}>
          <View style={{ alignItems: 'center', gap: 4 }}><Text style={s.uInfo}>{u.zeit ? 'Sekunden' : 'Wiederholungen'}</Text><Stepper wert={w.wdh} setWert={(v) => setWerte({ ...werte, [x.uid]: { ...w, wdh: Math.max(1, v) } })} schritt={u.zeit ? 10 : 1} min={1} /></View>
          {!u.zeit && u.geraet !== 'kg' && <View style={{ alignItems: 'center', gap: 4 }}><Text style={s.uInfo}>Gewicht</Text><Stepper wert={w.gewicht} setWert={(v) => setWerte({ ...werte, [x.uid]: { ...w, gewicht: v } })} schritt={2.5} einheit=" kg" /></View>}
        </View>
        <View style={{ alignSelf: 'stretch' }}><Knopf farbe="gruen" titel="Satz geschafft" onPress={geschafft} /></View>
        {naechste && <Text style={s.leise}>Danach: {schritte[i + 1].uid === x.uid ? `Satz ${schritte[i + 1].satz}` : naechste.name}</Text>}
      </ScrollView>
      <Modal visible={pause > 0} transparent animationType="fade">
        <View style={s.pauseHinter}>
          <View style={s.pauseKarte}>
            <Av a={av} w={110} />
            <Text style={s.h2}>Pause</Text>
            <Text style={[s.h1, { fontSize: 56, color: C.blauD }]}>{pause}</Text>
            <Text style={s.leise}>Atmen, trinken, gleich geht's weiter.</Text>
            <View style={{ alignSelf: 'stretch' }}><Knopf hell titel="Überspringen" onPress={() => setPause(0)} /></View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function Feier({ daten, av, streak, onClose }) {
  const y = useRef(new Animated.Value(0)).current;
  const sc = useRef(new Animated.Value(1)).current;
  const txt = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!daten) return;
    y.setValue(0); sc.setValue(1); txt.setValue(0); vibe('erfolg');
    Animated.sequence([
      Animated.timing(sc, { toValue: 0.86, duration: 160, useNativeDriver: true }),
      Animated.parallel([Animated.timing(sc, { toValue: 1.08, duration: 200, useNativeDriver: true }), Animated.timing(y, { toValue: -90, duration: 300, easing: Easing.out(Easing.cubic), useNativeDriver: true })]),
      Animated.timing(y, { toValue: 0, duration: 260, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
      Animated.timing(sc, { toValue: 0.84, duration: 80, useNativeDriver: true }),
      Animated.spring(sc, { toValue: 1, friction: 3, useNativeDriver: true }),
    ]).start();
    Animated.timing(txt, { toValue: 1, duration: 400, delay: 700, easing: Easing.out(Easing.back(2)), useNativeDriver: true }).start();
  }, [daten]);
  if (!daten) return null;
  const box = (wert, label, farbe) => (<View style={[s.statBox, { borderColor: C[farbe] }]}><Text style={[s.statLabel, { backgroundColor: C[farbe] }]}>{label}</Text><Text style={[s.h2, { color: C[farbe + 'D'], paddingVertical: 6 }]}>{wert}</Text></View>);
  return (
    <Modal visible animationType="fade" onRequestClose={onClose}>
      <SafeAreaView style={[s.screen, { alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 }]}>
        <Animated.Text style={[s.geschafft, { transform: [{ scale: txt }] }]}>Geschafft!</Animated.Text>
        <Animated.View style={{ transform: [{ translateY: y }, { scaleY: sc }] }}><Av a={av} w={200} /></Animated.View>
        <Text style={s.h1}>🔥 {streak} {streak === 1 ? 'Tag' : 'Tage'} Streak</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>{box(daten.saetze, 'SÄTZE', 'gelb')}{box(`${daten.minuten} min`, 'ZEIT', 'blau')}{box(`${daten.kg} kg`, 'BEWEGT', 'gruen')}</View>
        <Text style={[s.leise, { textAlign: 'center' }]}>Stark. Leg das Handy weg und trink was.</Text>
        <View style={{ alignSelf: 'stretch' }}><Knopf titel="Weiter" onPress={onClose} /></View>
      </SafeAreaView>
    </Modal>
  );
}

/* ---------- App ---------- */
export default function App() {
  const [fonts] = useFonts({ Fredoka_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold, Nunito_900Black });
  const [st, setSt] = useState(null);
  const [tab, setTab] = useState('heute');
  const [ansicht, setAnsicht] = useState(null); // {art:'editor'|'workout'|'charakter', ...}
  const [feier, setFeier] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((r) => setSt(r ? { ...neuerStand(), ...JSON.parse(r) } : neuerStand())).catch(() => setSt(neuerStand()));
  }, []);
  const speichern = (neu) => { setSt(neu); AsyncStorage.setItem(KEY, JSON.stringify(neu)).catch(() => {}); };
  if (!fonts || !st) return <View style={{ flex: 1, backgroundColor: C.creme }} />;

  const tag = tag0 + (st.extra || 0);
  const wt = wochentag(tag);
  const geplant = (d) => st.plan.some((p) => p.tage.includes(wochentag(d)));
  const okTag = (d) => !!st.log[d] || !geplant(d);
  let streak = 0;
  if (st.erster != null) { let d = st.log[tag] ? tag : tag - 1; while (d >= st.erster && okTag(d)) { if (st.log[d]) streak++; d--; } }
  const heutePlan = st.plan.filter((p) => p.tage.includes(wt));
  const erledigt = st.log[tag];

  const Rahmen = ({ children }) => <SafeAreaProvider><SafeAreaView style={s.screen} edges={['top', 'left', 'right']}><StatusBar style="dark" />{children}</SafeAreaView></SafeAreaProvider>;

  if (!st.start || ansicht?.art === 'charakter') {
    return <Rahmen><Baukasten st={st} titel={st.start ? 'Charakter ändern' : 'Erstelle deinen Charakter'} fertig={(n) => { speichern({ ...n, start: true, erster: n.erster ?? tag }); setAnsicht(null); }} /></Rahmen>;
  }
  if (ansicht?.art === 'editor') {
    const neu = ansicht.index == null;
    return (
      <Rahmen>
        <Editor tagPlan={neu ? ansicht.vorlage : st.plan[ansicht.index]} zurueck={() => setAnsicht(null)}
          speichernTag={(p) => { const plan = neu ? [...st.plan, p] : st.plan.map((q, j) => (j === ansicht.index ? p : q)); speichern({ ...st, plan }); setAnsicht(null); }}
          loeschen={neu ? null : () => { speichern({ ...st, plan: st.plan.filter((_, j) => j !== ansicht.index) }); setAnsicht(null); }} />
      </Rahmen>
    );
  }
  if (ansicht?.art === 'workout') {
    return (
      <Rahmen>
        <Workout tagPlan={ansicht.plan} av={st.av} abbrechen={() => setAnsicht(null)}
          fertig={(d) => { const neu = { ...st, log: { ...st.log, [tag]: { ...d, name: ansicht.plan.name } } }; speichern(neu); setAnsicht(null); setFeier(d); }} />
      </Rahmen>
    );
  }

  const gesamt = Object.values(st.log).reduce((a, l) => ({ w: a.w + 1, s: a.s + l.saetze, kg: a.kg + l.kg }), { w: 0, s: 0, kg: 0 });

  return (
    <Rahmen>
      <View style={s.kopf}>
        <Text style={s.stat}>🔥 {streak}</Text>
        <Text style={[s.stat, { color: C.gelbD }]}>💪 {gesamt.w}</Text>
        <Pressable onPress={() => speichern({ ...st, extra: (st.extra || 0) + 1 })} style={s.test}><Text style={s.testText}>Nächster Tag ›</Text></Pressable>
      </View>

      {tab === 'heute' && (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
          <View style={s.buehne}>
            <View style={{ marginBottom: -8 }}><Av a={st.av} w={120} /></View>
            <View style={s.blase}><Text style={s.blaseText}>
              {erledigt ? `${erledigt.name} erledigt! Ruh dich aus, ${st.name}.` : heutePlan.length ? `Heute ist ${heutePlan[0].name}-Tag. Los geht's, ${st.name}!` : st.plan.length ? 'Heute ist Ruhetag. Erholung macht stark.' : 'Erstell deinen ersten Trainingsplan!'}
            </Text></View>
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
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
                {p.uebungen.map((x, j) => { const u = uebung(x.uid); return u ? <View key={j} style={{ alignItems: 'center', width: 90 }}><Bild u={u} w={80} /><Text style={[s.uInfo, { textAlign: 'center' }]} numberOfLines={2}>{u.name}</Text></View> : null; })}
              </ScrollView>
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
            <Pressable key={i} onPress={() => setAnsicht({ art: 'editor', index: i })} style={s.karte}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}><Text style={[s.h2, { flex: 1 }]}>{p.name}</Text><Text style={s.uInfo}>bearbeiten ›</Text></View>
              <View style={{ flexDirection: 'row', gap: 4 }}>{TAGE.map((t, j) => <View key={t} style={[s.miniTag, p.tage.includes(j) && { backgroundColor: C.pink }]}><Text style={[s.miniTagText, p.tage.includes(j) && { color: C.weiss }]}>{t}</Text></View>)}</View>
              <Text style={s.uInfo}>{p.uebungen.map((x) => uebung(x.uid)?.name).filter(Boolean).join(' · ')}</Text>
            </Pressable>
          ))}
          <Text style={s.label}>NEUER TRAININGSTAG</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {VORLAGEN.map((v) => <Chip key={v.name} text={`${v.name} (Vorlage)`} farbe={v.farbe} onPress={() => setAnsicht({ art: 'editor', vorlage: { name: v.name, tage: [], uebungen: v.uebungen } })} />)}
          </View>
          <Knopf hell titel="+ Leerer Trainingstag" onPress={() => setAnsicht({ art: 'editor', vorlage: { name: '', tage: [wt], uebungen: [] } })} />
          <Text style={[s.leise, { fontSize: 12 }]}>{UEBUNGEN.length} Übungen mit Bild: Maschine, Kurzhantel, Langhantel, Kabelzug, Körpergewicht, Kettlebell, Band und Cardio.</Text>
        </ScrollView>
      )}

      {tab === 'ich' && (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
          <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
            <View style={[s.buehne, { width: 110, height: 130, alignItems: 'center' }]}><Av a={st.av} w={96} /></View>
            <View style={{ flex: 1 }}><Text style={s.h1}>{st.name}</Text><Text style={s.leise}>🔥 {streak} Tage Streak</Text></View>
          </View>
          <Knopf hell titel="Charakter ändern" onPress={() => setAnsicht({ art: 'charakter' })} />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {[[gesamt.w, 'Workouts', 'pink'], [gesamt.s, 'Sätze', 'gelb'], [`${gesamt.kg}`, 'kg bewegt', 'gruen']].map(([w, l, f]) => (
              <View key={l} style={[s.karte, { flex: 1, alignItems: 'center' }]}><Text style={[s.h2, { color: C[f + 'D'] }]}>{w}</Text><Text style={s.uInfo}>{l}</Text></View>
            ))}
          </View>
          <Pressable onPress={() => speichern(neuerStand())}><Text style={[s.leise, { textAlign: 'center', textDecorationLine: 'underline', fontSize: 12 }]}>Alles zurücksetzen (Test)</Text></Pressable>
        </ScrollView>
      )}

      <SafeAreaView edges={['bottom']} style={s.tabs}>
        {[['heute', 'Heute', '🏠'], ['plan', 'Plan', '📋'], ['ich', 'Ich', '🙂']].map(([id, n, i]) => (
          <Pressable key={id} onPress={() => { vibe(); setTab(id); }} style={[s.tab, tab === id && { backgroundColor: C.pinkH }]}>
            <Text style={{ fontSize: 20 }}>{i}</Text><Text style={[s.tabText, tab === id && { color: C.pinkD }]}>{n}</Text>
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
  knopf: { borderRadius: 16, paddingVertical: 15, paddingHorizontal: 18, alignItems: 'center' },
  knopfText: { fontFamily: F.knopf, fontSize: 16, letterSpacing: 1 },
  chip: { backgroundColor: C.weiss, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 4, borderRadius: 99, paddingHorizontal: 14, paddingVertical: 8 },
  chipText: { fontFamily: F.textX, fontSize: 14, color: C.tusche },
  input: { fontFamily: F.textX, fontSize: 16, color: C.tusche, backgroundColor: C.weiss, borderWidth: 2, borderColor: C.radiergummi, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12 },
  buehne: { backgroundColor: C.pinkH, borderRadius: 24, minHeight: 150, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', padding: 8 },
  raster: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opt: { width: '23%', aspectRatio: 1, backgroundColor: C.weiss, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 4, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  blase: { flex: 1, backgroundColor: C.weiss, borderRadius: 16, padding: 12, marginBottom: 24, marginLeft: 6 },
  blaseText: { fontFamily: F.textX, fontSize: 14, color: C.tusche },
  karte: { backgroundColor: C.weiss, borderRadius: 20, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 5, padding: 14, gap: 10 },
  balken: { height: 16, borderRadius: 99, backgroundColor: C.radiergummi, overflow: 'hidden' },
  balkenFill: { height: '100%', borderRadius: 99 },
  woche: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: C.weiss, borderRadius: 20, borderWidth: 2, borderColor: C.radiergummi, padding: 12 },
  wocheKreis: { width: 34, height: 34, borderRadius: 17, borderWidth: 2, borderColor: C.radiergummi, alignItems: 'center', justifyContent: 'center' },
  tagKreis: { flex: 1, aspectRatio: 1, borderRadius: 99, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 4, backgroundColor: C.weiss, alignItems: 'center', justifyContent: 'center' },
  miniTag: { flex: 1, borderRadius: 8, backgroundColor: C.cremeD, paddingVertical: 3, alignItems: 'center' },
  miniTagText: { fontFamily: F.knopf, fontSize: 11, color: C.graphit },
  zeile: { backgroundColor: C.weiss, borderRadius: 18, borderWidth: 2, borderColor: C.radiergummi, padding: 10, gap: 8 },
  uKarte: { width: '48%', backgroundColor: C.weiss, borderRadius: 18, borderWidth: 2, borderColor: C.radiergummi, borderBottomWidth: 5, padding: 8, gap: 4 },
  uName: { fontFamily: F.knopf, fontSize: 14, color: C.tusche },
  uInfo: { fontFamily: F.text, fontSize: 12, color: C.graphit },
  stepper: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.cremeD, borderRadius: 14 },
  stepBtn: { width: 30, height: 36, alignItems: 'center', justifyContent: 'center' },
  stepTxt: { fontFamily: F.knopf, fontSize: 20, color: C.tusche },
  stepWert: { fontFamily: F.knopf, fontSize: 16, color: C.tusche, minWidth: 38, textAlign: 'center' },
  satzPunkt: { width: 22, height: 22, borderRadius: 11, borderWidth: 3, borderColor: C.radiergummi, backgroundColor: C.weiss },
  pauseHinter: { flex: 1, backgroundColor: 'rgba(60,60,60,0.45)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  pauseKarte: { backgroundColor: C.creme, borderRadius: 28, padding: 20, alignItems: 'center', gap: 8, alignSelf: 'stretch' },
  statBox: { borderWidth: 2, borderRadius: 14, overflow: 'hidden', minWidth: 90, alignItems: 'center' },
  statLabel: { fontFamily: F.knopf, fontSize: 11, color: C.tusche, alignSelf: 'stretch', textAlign: 'center', paddingVertical: 3 },
  geschafft: { fontFamily: F.head, fontSize: 44, color: C.gruen },
  tabs: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: C.weiss, borderTopWidth: 2, borderTopColor: C.cremeD, paddingTop: 6 },
  tab: { alignItems: 'center', paddingHorizontal: 18, paddingVertical: 4, borderRadius: 14, marginBottom: 4 },
  tabText: { fontFamily: F.knopf, fontSize: 11, color: C.bleistift },
});
