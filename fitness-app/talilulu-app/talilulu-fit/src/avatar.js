// Charakter-Baukasten (aus dem Talilulu-Social-Prototyp), Style-Blueprint: Grundformen, drei Farbstufen, kein Schwarz.
const T="#3C3C3C";
const shade=(h,f)=>{const n=parseInt(h.slice(1),16);return "#"+[n>>16,(n>>8)&255,n&255].map(x=>Math.max(0,Math.min(255,Math.round(f<0?x*(1+f):x+(255-x)*f)))).map(x=>x.toString(16).padStart(2,"0")).join("")};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const OPT={
 haut:["#FFE0CC","#F5C9A6","#E2A97E","#C68A5E","#9A6440","#6E4529"],
 haare:["kurz","wuschel","lang","zoepfe","dutt","seite","glatze"],
 haarfarbe:["#3C3C3C","#7A4B2A","#C98A4B","#F2C14E","#B37BA4","#14BDEB","#E86A8A","#F3F3F3"],
 augen:["punkt","glanz","froh","stern","muede"],
 mund:["laecheln","offen","katze","gerade"],
 oberteil:["#B37BA4","#14BDEB","#FFFFFF","#3C3C3C","#F2C14E","#2FB57E","#E86A8A","#DCCDE8"],
 extra:["keins","stern","brille","kopfhoerer","cap","krone"]
};
const NAMES={haut:"Haut",haare:"Haare",haarfarbe:"Haarfarbe",augen:"Augen",mund:"Mund",oberteil:"Oberteil",extra:"Extra"};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const randomAv=()=>({haut:rnd(OPT.haut),haare:rnd(OPT.haare),haarfarbe:rnd(OPT.haarfarbe),augen:rnd(OPT.augen),mund:rnd(OPT.mund),oberteil:rnd(OPT.oberteil),extra:rnd(OPT.extra)});
const validAv=a=>a&&typeof a==="object"?Object.fromEntries(Object.keys(OPT).map(k=>[k,OPT[k].includes(a[k])?a[k]:OPT[k][0]])):randomAv();
const star=(cx,cy,R,col)=>{let p=[];for(let i=0;i<10;i++){const a=(90+i*36)*Math.PI/180,r=i%2?R*.45:R;p.push((cx+Math.cos(a)*r).toFixed(1)+","+(cy+Math.sin(a)*r).toFixed(1))}return `<polygon points="${p.join(" ")}" fill="${col}" stroke="${col}" stroke-width="${R*.18}" stroke-linejoin="round"/>`};

/* Avatar: alle gleich groß, gleiche Grundform. Jede Farbe in drei Stufen, keine Umrisse, kein Schwarz. */
function avatar(a,{w=120}={}){a=validAv(a);
 const s=a.haut,sd=shade(s,-.14),sh=shade(s,.35),h=a.haarfarbe,hd=shade(h,-.22),hh=shade(h,.3),o=a.oberteil,od=shade(o,-.16),oh=shade(o,.35);
 const back={lang:`<path d="M24 66 Q20 118 34 128 L86 128 Q100 118 96 66Z" fill="${hd}"/>`,zoepfe:`<circle cx="22" cy="78" r="13" fill="${hd}"/><circle cx="98" cy="78" r="13" fill="${hd}"/><circle cx="18" cy="98" r="10" fill="${hd}"/><circle cx="102" cy="98" r="10" fill="${hd}"/>`,dutt:`<circle cx="60" cy="16" r="16" fill="${h}"/>`}[a.haare]||"";
 const front={kurz:`<path d="M28 58 Q30 24 60 22 Q90 24 92 58 Q78 44 60 46 Q42 44 28 58Z" fill="${h}"/>`,
  wuschel:`<circle cx="38" cy="38" r="15" fill="${h}"/><circle cx="58" cy="28" r="17" fill="${h}"/><circle cx="80" cy="36" r="15" fill="${h}"/><circle cx="91" cy="52" r="10" fill="${h}"/><circle cx="29" cy="53" r="10" fill="${h}"/>`,
  lang:`<path d="M26 64 Q26 22 60 20 Q94 22 94 64 Q86 46 72 42 Q60 52 44 44 Q32 50 26 64Z" fill="${h}"/>`,
  zoepfe:`<path d="M28 58 Q30 22 60 21 Q90 22 92 58 Q80 40 60 40 Q40 40 28 58Z" fill="${h}"/>`,
  dutt:`<path d="M28 58 Q30 24 60 23 Q90 24 92 58 Q76 42 60 42 Q44 42 28 58Z" fill="${h}"/>`,
  seite:`<path d="M28 62 Q26 22 62 21 Q94 24 92 52 Q70 50 50 38 Q42 52 28 62Z" fill="${h}"/>`,glatze:""}[a.haare];
 const shine=a.haare!=="glatze"?`<ellipse cx="46" cy="32" rx="9" ry="4" fill="${hh}" opacity=".9" transform="rotate(-20 46 32)"/>`:"";
 const eyes={punkt:`<circle cx="47" cy="66" r="5.5" fill="${T}"/><circle cx="73" cy="66" r="5.5" fill="${T}"/>`,
  glanz:`<ellipse cx="47" cy="66" rx="7" ry="8.5" fill="${T}"/><ellipse cx="73" cy="66" rx="7" ry="8.5" fill="${T}"/><circle cx="49.5" cy="62.5" r="2.8" fill="#fff"/><circle cx="75.5" cy="62.5" r="2.8" fill="#fff"/>`,
  froh:`<path d="M40 68 q7 -9 14 0 M66 68 q7 -9 14 0" stroke="${T}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
  stern:star(47,66,8,"#B37BA4")+star(73,66,8,"#B37BA4"),
  muede:`<path d="M40 66 q7 6 14 0 M66 66 q7 6 14 0" stroke="${T}" stroke-width="4" fill="none" stroke-linecap="round"/>`}[a.augen];
 const mouth={laecheln:`<path d="M53 79 q7 7 14 0" stroke="${T}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,offen:`<path d="M52 78 q8 12 16 0Z" fill="${T}"/>`,
  katze:`<path d="M52 79 q4 5 8 0 q4 5 8 0" stroke="${T}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,gerade:`<path d="M54 80 h12" stroke="${T}" stroke-width="3.6" stroke-linecap="round"/>`}[a.mund];
 const extra={keins:"",stern:`<g transform="rotate(-15 88 40)">${star(88,40,9,"#F2C14E")}</g>`,
  brille:`<circle cx="47" cy="66" r="11" fill="none" stroke="${T}" stroke-width="3.4"/><circle cx="73" cy="66" r="11" fill="none" stroke="${T}" stroke-width="3.4"/><path d="M58 66 h4" stroke="${T}" stroke-width="3.4"/>`,
  kopfhoerer:`<path d="M24 64 Q24 18 60 18 Q96 18 96 64" stroke="${T}" stroke-width="6" fill="none"/><rect x="16" y="56" width="14" height="22" rx="7" fill="#14BDEB"/><rect x="90" y="56" width="14" height="22" rx="7" fill="#14BDEB"/>`,
  cap:`<path d="M26 50 Q28 18 60 18 Q92 18 94 50Z" fill="#B37BA4"/><path d="M60 46 Q90 44 108 52 Q90 56 60 54Z" fill="#8F5F84"/><circle cx="60" cy="20" r="4" fill="#8F5F84"/>`,
  krone:`<path d="M38 30 L44 12 L52 24 L60 8 L68 24 L76 12 L82 30Z" fill="#F2C14E" stroke="#F2C14E" stroke-width="4" stroke-linejoin="round"/>`}[a.extra];
 return `<svg viewBox="0 0 120 150" width="${w}" height="${w*1.25}" aria-hidden="true">
  <ellipse cx="60" cy="146" rx="30" ry="4" fill="rgba(0,0,0,.08)"/>
  ${back}
  <rect x="45" y="132" width="13" height="12" rx="6" fill="${od}"/><rect x="62" y="132" width="13" height="12" rx="6" fill="${od}"/>
  <path d="M34 140 Q32 104 60 102 Q88 104 86 140Z" fill="${o}"/><path d="M34 140 Q33 122 40 112 Q38 128 44 140Z" fill="${od}"/><path d="M50 106 Q60 112 70 106" stroke="${oh}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="22" cy="68" r="8" fill="${sd}"/><circle cx="98" cy="68" r="8" fill="${sd}"/>
  <circle cx="60" cy="64" r="40" fill="${s}"/>
  <ellipse cx="40" cy="78" rx="7" ry="4" fill="#E86A8A" opacity=".35"/><ellipse cx="80" cy="78" rx="7" ry="4" fill="#E86A8A" opacity=".35"/>
  ${front}${shine}${eyes}${mouth}${extra}</svg>`;
}


export { OPT, NAMES, randomAv, validAv, avatar, shade, star, esc };
