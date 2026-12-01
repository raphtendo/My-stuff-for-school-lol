import Svg, { Path, Ellipse, Circle, Rect, G } from 'react-native-svg';
import { C } from './farben';

// Teddy nach Style-Blueprint: Grundformen, keine Umrisse, drei Farbstufen, kein echtes Schwarz.
export default function Teddy({ size = 160, mood = 'idle' }) {
  const eye = C.tusche;
  let eyes;
  if (mood === 'happy') {
    eyes = (
      <G>
        <Path d="M184 170 q28 -32 56 0" stroke={eye} strokeWidth={12} fill="none" strokeLinecap="round" />
        <Path d="M260 170 q28 -32 56 0" stroke={eye} strokeWidth={12} fill="none" strokeLinecap="round" />
      </G>
    );
  } else if (mood === 'sad') {
    eyes = (
      <G>
        <Ellipse cx={212} cy={172} rx={33} ry={34} fill="#fff" />
        <Ellipse cx={288} cy={172} rx={33} ry={34} fill="#fff" />
        <Ellipse cx={214} cy={186} rx={14} ry={18} fill={eye} />
        <Ellipse cx={286} cy={186} rx={14} ry={18} fill={eye} />
        <Path d="M180 134 L236 146" stroke={eye} strokeWidth={8} strokeLinecap="round" />
        <Path d="M320 134 L264 146" stroke={eye} strokeWidth={8} strokeLinecap="round" />
      </G>
    );
  } else {
    eyes = (
      <G>
        <Ellipse cx={212} cy={168} rx={33} ry={38} fill="#fff" />
        <Ellipse cx={288} cy={168} rx={33} ry={38} fill="#fff" />
        <Ellipse cx={220} cy={176} rx={15} ry={22} fill={eye} />
        <Ellipse cx={280} cy={176} rx={15} ry={22} fill={eye} />
        <Circle cx={213} cy={163} r={7} fill="#fff" />
        <Circle cx={273} cy={163} r={7} fill="#fff" />
      </G>
    );
  }
  const happy = mood === 'happy';
  return (
    <Svg width={size} height={size} viewBox="0 0 500 500">
      <Ellipse cx={250} cy={488} rx={120} ry={10} fill="rgba(0,0,0,0.08)" />
      {/* Körper */}
      <Path
        d="M204 252 C 176 266, 140 322, 140 364 C 140 396, 160 414, 180 424 L 180 452 Q 180 472 210 472 Q 240 472 240 452 L 240 430 Q 250 424 260 430 L 260 452 Q 260 472 290 472 Q 320 472 320 452 L 320 424 C 340 414, 360 396, 360 364 C 360 322, 324 266, 296 252 Z"
        fill={C.braun}
      />
      <Ellipse cx={250} cy={354} rx={64} ry={48} fill={C.braunH2} />
      <Rect x={166} y={458} width={84} height={27} rx={13.5} fill={C.braunD} />
      <Rect x={250} y={458} width={84} height={27} rx={13.5} fill={C.braunD} />
      {/* Arme */}
      {happy ? (
        <G>
          <Path d="M206 274 L 150 230 L 120 160" stroke={C.braunD2} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M294 274 L 350 230 L 380 160" stroke={C.braunD2} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Circle cx={120} cy={156} r={22} fill={C.braunD} />
          <Circle cx={380} cy={156} r={22} fill={C.braunD} />
        </G>
      ) : (
        <G>
          <Path d="M206 274 Q 166 322 170 386" stroke={C.braunD2} strokeWidth={40} fill="none" strokeLinecap="round" />
          <Path d="M294 274 Q 334 322 330 386" stroke={C.braunD2} strokeWidth={40} fill="none" strokeLinecap="round" />
          <Circle cx={170} cy={392} r={22} fill={C.braunD} />
          <Circle cx={330} cy={392} r={22} fill={C.braunD} />
        </G>
      )}
      {/* Kopf */}
      <G translateY={mood === 'sad' ? 10 : 0}>
        <Circle cx={160} cy={76} r={41} fill={C.braun} />
        <Circle cx={160} cy={76} r={20} fill={C.braunH2} />
        <Circle cx={340} cy={76} r={41} fill={C.braun} />
        <Circle cx={340} cy={76} r={20} fill={C.braunH2} />
        <Circle cx={250} cy={160} r={112} fill={C.braun} />
        <G transform="translate(250 172) scale(1.12) translate(-250 -172)">
          <Path d="M170 168 C 170 120, 236 116, 250 142 C 264 116, 330 120, 330 168 C 330 214, 290 232, 250 222 C 210 232, 170 214, 170 168 Z" fill={C.braunH} />
          {eyes}
          <Ellipse cx={250} cy={226} rx={35} ry={24} fill={C.braunH2} />
          <Path d="M236 212 Q 250 204 264 212 Q 266 224 250 228 Q 234 224 236 212 Z" fill={C.braunD} />
          {happy && <Path d="M232 238 Q250 262 268 238 Z" fill={C.braunD} />}
        </G>
      </G>
    </Svg>
  );
}
