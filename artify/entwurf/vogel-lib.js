const R="#ff2d3d",D="#d81726",K="#1d1416",W="#ffffff";
const rot=(x,y,a,cx,cy)=>{const r=a*Math.PI/180,dx=x-cx,dy=y-cy;return [cx+dx*Math.cos(r)-dy*Math.sin(r),cy+dx*Math.sin(r)+dy*Math.cos(r)]};
// Flügel/Schwanz als Fächer aus Federn (überlappende Ellipsen = flache, gezackte Kante)
function fan(cx,cy,a0,a1,len,n,wd,col,cov=true){let s="";for(let i=0;i<n;i++){const a=a0+(a1-a0)*(n===1?0:i/(n-1)),l=len*(1-.08*Math.abs(i-(n-1)/2)/((n-1)/2||1));const r=a*Math.PI/180,ex=cx+Math.cos(r)*l/2,ey=cy+Math.sin(r)*l/2;s+=`<ellipse cx="${ex}" cy="${ey}" rx="${l/2}" ry="${wd}" transform="rotate(${a} ${ex} ${ey})" fill="${col}"/>`}
  if(cov){const am=(a0+a1)/2*Math.PI/180;s+=`<ellipse cx="${cx+Math.cos(am)*len*.22}" cy="${cy+Math.sin(am)*len*.22}" rx="${len*.32}" ry="${len*.2}" transform="rotate(${(a0+a1)/2} ${cx+Math.cos(am)*len*.22} ${cy+Math.sin(am)*len*.22})" fill="${col}"/>`}return s}
const eye=(x,y,closed,r=8)=>closed?`<path d="M${x-r} ${y} Q${x} ${y+r*.9} ${x+r} ${y}" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`:`<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x+r*.35}" cy="${y-r*.35}" r="${r*.3}" fill="${W}"/>`;

/* ---------- Seitenansicht (schaut nach links), rundliche Nachtigall ---------- */
function side(o={}){
  const {head=0,wing="folded",legs="perch",tail="long",beak="closed",closed=false,puff=1,threeQ=false,prop=""}=o;
  let s="";
  // Schwanz
  if(tail==="long")s+=`<path d="M236 236 L344 314 L328 336 L220 262 Z" fill="${D}"/>`;
  else if(tail==="fan")s+=fan(234,250,18,52,118,5,13,D,false);
  else if(tail==="up")s+=`<path d="M236 236 L330 180 L344 200 L232 262 Z" fill="${D}"/>`;
  // hinterer Flügel (beim Fliegen)
  if(wing==="up")s+=fan(204,176,-112,-58,150,6,15,D);
  if(wing==="down")s+=fan(204,182,62,108,140,6,15,D);
  if(wing==="glide")s+=fan(204,176,-40,-12,165,6,14,D);
  // Beine
  if(legs==="perch"||legs==="stand")s+=`<path d="M168 266 L160 316 M160 316 l-12 4 M160 316 l12 4 M194 270 L198 316 M198 316 l-12 4 M198 316 l12 4" stroke="${K}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  if(legs==="dangle")s+=`<path d="M170 268 L178 306 l-8 8 M178 306 l10 6 M192 270 L204 304 l-8 8 M204 304 l10 6" stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  if(legs==="forward")s+=`<path d="M168 266 L130 300 l-4 12 M130 300 l12 6 M190 270 L156 306 l-4 12 M156 306 l12 6" stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  if(legs==="perch")s+=`<path d="M70 322 Q200 312 340 326" stroke="${K}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
  // Körper (rund, aufrecht)
  s+=`<g transform="translate(180 210) scale(${puff}) translate(-180 -210)"><path d="M112 140 C120 108 172 98 192 122 C218 148 246 186 252 232 C246 260 232 272 220 272 C194 288 148 284 124 250 C102 220 98 170 112 140 Z" fill="${R}"/></g>`;
  // vorderer Flügel
  if(wing==="folded")s+=`<path d="M146 164 C204 154 248 200 264 254 C222 258 166 230 146 164 Z" fill="${D}"/>`;
  if(wing==="lifted")s+=`<path d="M150 168 C196 140 250 150 286 184 C246 214 182 214 150 168 Z" fill="${D}"/>`;
  if(wing==="up")s+=fan(192,182,-104,-56,140,6,15,D);
  if(wing==="down")s+=fan(192,188,52,98,130,6,15,D);
  if(wing==="glide")s+=fan(192,184,-30,-4,160,6,14,D);
  if(wing==="wave")s+=fan(162,176,-150,-110,110,5,13,D);
  // Kopf (drehbar um den Hals)
  let h=`<circle cx="142" cy="118" r="46" fill="${R}"/>`;
  if(beak==="closed")h+=`<path d="M100 110 L${threeQ?76:62} 121 L100 128 Z" fill="${K}"/>`;
  if(beak==="open")h+=`<path d="M100 108 L64 108 L100 119 Z" fill="${K}"/><path d="M100 124 L68 138 L100 130 Z" fill="${K}"/>`;
  h+=eye(threeQ?132:124,106,closed);
  if(threeQ)h+=`<path d="M170 96 a8 8 0 0 1 0 16" fill="${K}"/>`;
  if(prop==="pencil")h+=`<g transform="rotate(-12 70 124)"><rect x="18" y="117" width="74" height="12" rx="3" fill="#ffc531"/><rect x="18" y="117" width="12" height="12" rx="3" fill="#ff8fb0"/><path d="M92 117 L110 123 L92 129 Z" fill="#f2d1a4"/><path d="M104 121 L110 123 L104 125 Z" fill="${K}"/></g>`;
  if(prop==="brush")h+=`<g transform="rotate(-18 70 124)"><rect x="20" y="118" width="64" height="9" rx="4" fill="#a8683c"/><rect x="82" y="116" width="12" height="13" rx="2" fill="#c9bcae"/><path d="M94 116 Q118 122 94 129 Z" fill="#4aa8ff"/></g>`;
  s+=`<g transform="rotate(${head} 160 158)">${h}</g>`;
  return s;
}
/* ---------- Vorderansicht ---------- */
function front(o={}){
  const {wings="folded",beak="closed",closed=false,legs="perch",puff=1,back=false,look=0}=o;let s="";
  if(back)s+=`<path d="M186 268 L178 352 L200 360 L222 352 L214 268 Z" fill="${D}"/>`;
  else s+=`<path d="M190 280 L184 336 L216 336 L210 280 Z" fill="${D}"/>`;
  if(wings==="up"){s+=fan(158,190,-170,-110,150,6,15,D);s+=fan(242,190,-10,-70,150,6,15,D)}
  if(wings==="down"){s+=fan(158,200,110,170,140,6,15,D);s+=fan(242,200,70,10,140,6,15,D)}
  if(wings==="out"){s+=fan(156,196,170,215,110,5,13,D);s+=fan(244,196,10,-35,110,5,13,D)}
  if(legs==="perch"||legs==="stand")s+=`<path d="M184 280 L182 322 M182 322 l-10 5 M182 322 l10 5 M216 280 L218 322 M218 322 l-10 5 M218 322 l10 5" stroke="${K}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  if(legs==="perch")s+=`<path d="M80 328 Q200 320 320 330" stroke="${K}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
  s+=`<ellipse cx="200" cy="218" rx="${70*puff}" ry="${80*puff}" fill="${R}"/>`;
  if(wings==="folded"){s+=`<path d="M134 186 C120 230 140 280 170 292 C160 250 158 214 134 186 Z" fill="${D}"/><path d="M266 186 C280 230 260 280 230 292 C240 250 242 214 266 186 Z" fill="${D}"/>`}
  if(back&&wings==="folded")s+=`<path d="M142 170 C176 160 224 160 258 170 C250 240 226 286 200 290 C174 286 150 240 142 170 Z" fill="${D}"/>`;
  let h=`<circle cx="200" cy="124" r="50" fill="${R}"/>`;
  if(!back){h+=eye(178,116,closed,8)+eye(222,116,closed,8);
    h+=beak==="open"?`<path d="M190 130 L210 130 L200 146 Z" fill="${K}"/><path d="M192 150 L208 150 L200 158 Z" fill="${K}"/>`:`<path d="M190 130 L210 130 L200 152 Z" fill="${K}"/>`}
  s+=`<g transform="rotate(${look} 200 168)">${h}</g>`;return s;
}
/* ---------- Draufsicht (fliegend von oben / unten) ---------- */
function topView(o={}){const {under=false,spread=1}=o;let s="";
  s+=fan(200,300,72,108,110,5,13,D,false);
  s+=fan(170,200,-200,-160,170*spread,7,15,D);s+=fan(230,200,20,-20,170*spread,7,15,D);
  s+=`<ellipse cx="200" cy="225" rx="44" ry="${80}" fill="${R}"/><circle cx="200" cy="140" r="38" fill="${R}"/><path d="M193 108 L200 84 L207 108 Z" fill="${K}"/>`;
  if(!under)s+=`<circle cx="186" cy="128" r="5" fill="${K}"/><circle cx="214" cy="128" r="5" fill="${K}"/>`;
  if(under)s+=`<path d="M190 300 l-6 14 M210 300 l6 14" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`;
  return s}

