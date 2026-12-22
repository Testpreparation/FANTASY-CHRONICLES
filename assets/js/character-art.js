const designs={
  luna:{hair:"#8c78b9",light:"#d9c8f4",eye:"#7864b8",cloth:"#f4edf9",accent:"#d7b56f",style:"long",gender:"f",ornament:"star",role:"healer"},
  kael:{hair:"#a95b42",light:"#efb47b",eye:"#b87545",cloth:"#f3e4d5",accent:"#d49a4e",style:"short",gender:"m",ornament:"crest",role:"sword"},
  sylph:{hair:"#72a68b",light:"#c4e3bd",eye:"#679c8b",cloth:"#e9f2e8",accent:"#c4b16b",style:"ponytail",gender:"f",ornament:"leaf",role:"bow"},
  mira:{hair:"#547fa9",light:"#a9d4e9",eye:"#5796b5",cloth:"#e6f0f7",accent:"#d6c1e9",style:"bob",gender:"f",ornament:"drop",role:"mage"},
  noct:{hair:"#51466e",light:"#a89abf",eye:"#9a83c8",cloth:"#e9e5f0",accent:"#c6a8df",style:"fringe",gender:"m",ornament:"moon",role:"shield"},
  aria:{hair:"#b9798e",light:"#f0c1c8",eye:"#8baf83",cloth:"#f8e9e7",accent:"#d9b86f",style:"twin",gender:"f",ornament:"flower",role:"healer"},
  rion:{hair:"#527c9c",light:"#a7d1e6",eye:"#5d9fba",cloth:"#e8f0f4",accent:"#d8bd83",style:"spiky",gender:"m",ornament:"feather",role:"spear"},
  seraphina:{hair:"#7869a9",light:"#e5d8ff",eye:"#5d83d8",cloth:"#f7edf9",accent:"#edc96f",style:"twin",gender:"f",ornament:"star",role:"spear"}
};
const ornaments={
 star:`<path d="M128 42l5-12 5 12 12 5-12 5-5 12-5-12-12-5z" fill="${"ACCENT"}" stroke="#fff" stroke-width="2"/>`,
 crest:`<path d="M116 39l12-17 12 17-12 9z" fill="ACCENT" stroke="#fff" stroke-width="2"/><path d="M128 27v15" stroke="#fff" stroke-width="2"/>`,
 leaf:`<path d="M124 45q-3-19 15-24 2 18-15 24z" fill="ACCENT" stroke="#fff" stroke-width="1.5"/><path d="M124 45l12-17" stroke="#fff" stroke-width="1.5"/>`,
 drop:`<path d="M130 25q-18 20 0 28 18-8 0-28z" fill="ACCENT" stroke="#fff" stroke-width="2"/><circle cx="126" cy="43" r="2" fill="#fff"/>`,
 moon:`<path d="M137 25q-18 1-13 18 6 13 19 5-14 2-14-11 0-8 8-12z" fill="ACCENT" stroke="#fff" stroke-width="1.5"/>`,
 flower:`<g fill="ACCENT" stroke="#fff" stroke-width="1"><circle cx="128" cy="31" r="6"/><circle cx="119" cy="38" r="6"/><circle cx="137" cy="38" r="6"/><circle cx="123" cy="48" r="6"/><circle cx="133" cy="48" r="6"/></g><circle cx="128" cy="40" r="4" fill="#fff3c8"/>`,
 feather:`<path d="M116 46q-4-25 20-29 3 23-20 29z" fill="ACCENT" stroke="#fff" stroke-width="1.5"/><path d="M116 46l16-22m-10 15 8 0m-5-8 7 0" stroke="#fff" stroke-width="1.2"/>`
};
function hairShape(style,fill,stroke){
 const shapes={
  long:`<path d="M43 84Q25 19 88 17q61 0 48 78l-7 81q-13 13-23-4l-4-67H67l-7 72q-17 12-24-7z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`,
  short:`<path d="M43 83Q31 22 88 20q54 1 49 58l-9 19-7-30q-22 3-42-14-10 20-34 24z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`,
  ponytail:`<path d="M112 54q40 15 24 70-9 22-23 25 18-36-4-61z" fill="${fill}" stroke="${stroke}" stroke-width="2"/><path d="M43 82Q30 22 86 19q55 0 51 60l-9 54-15-37H63l-8 40q-17 7-19-10z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`,
  bob:`<path d="M42 82Q31 22 86 19q56 0 52 63l-8 42q-18 5-22-18l-1-32H68l-3 49q-19 6-25-15z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`,
  fringe:`<path d="M40 86Q26 22 86 18q59 0 54 66l-12 44-8-48q-20-13-31-29-14 23-44 33l-2 43-10-27z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`,
  twin:`<path d="M48 52Q16 22 25 88q4 28 22 31l4-38m68-29q32-30 24 36-4 28-22 31l-4-38" fill="${fill}" stroke="${stroke}" stroke-width="2"/><path d="M43 83Q30 22 86 19q56 0 52 64l-8 46-15-41H63l-8 42q-18 6-20-14z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`,
  spiky:`<path d="M39 85l-9-30 20 10-2-29 24 16 12-27 13 25 25-17-2 31 21-7-10 34-9 39-13-43H66l-8 43-13-34z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
 };
 return shapes[style]||shapes.long;
}
function renderSeraphinaArt(c){
 const id="fc-seraphina";
 return `<svg class="character-art seraphina-art" viewBox="0 0 360 560" role="img" aria-label="${c.name}、${c.title}の全身イラスト" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <linearGradient id="${id}-hair" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f1eaff"/><stop offset=".48" stop-color="#c7b4ed"/><stop offset="1" stop-color="#7765a8"/></linearGradient>
  <linearGradient id="${id}-cloth" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".48" stop-color="#eee4f8"/><stop offset="1" stop-color="#b8a2d5"/></linearGradient>
  <linearGradient id="${id}-gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff2bd"/><stop offset=".45" stop-color="#e7c36d"/><stop offset="1" stop-color="#9b713e"/></linearGradient>
  <linearGradient id="${id}-skin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff0e7"/><stop offset="1" stop-color="#eab9b1"/></linearGradient>
  <radialGradient id="${id}-aura"><stop stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#d9c5ff" stop-opacity=".48"/><stop offset="1" stop-color="#8c6bd1" stop-opacity="0"/></radialGradient>
  <filter id="${id}-glow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs>
 <g class="seraphina-aura"><ellipse cx="180" cy="285" rx="160" ry="250" fill="url(#${id}-aura)"/><circle cx="180" cy="260" r="151" fill="none" stroke="#d8c2ff" stroke-width="2" stroke-dasharray="3 12" opacity=".8"/><path d="M20 150Q180 15 340 150M22 390Q180 520 338 390" fill="none" stroke="#f7e7ff" stroke-width="3" opacity=".8"/></g>
 <g class="seraphina-lightning" fill="none" stroke="#c7a8ff" stroke-linecap="round" filter="url(#${id}-glow)"><path d="M35 185l28 22-14 28 35 18m202-122-25 37 20 23-32 25M52 390l28-16-9-28 32-22m207 45-25-15 12-31-29-20" stroke-width="4"/><path d="M302 92l-18 37h18l-20 38" stroke="#fff" stroke-width="5"/></g>
 <!-- spear and ornate crystal head -->
 <g class="seraphina-spear"><path d="M78 468L267 52" stroke="#98764e" stroke-width="8" stroke-linecap="round"/><path d="M78 468L267 52" stroke="#f9e7b4" stroke-width="2"/><path d="M267 35l-20 34 20-8 20 8z" fill="#f4f0ff" stroke="#d8b66c" stroke-width="4"/><path d="M267 22l8 16-8 18-8-18z" fill="#a88ae4" stroke="#fff" stroke-width="2"/><path d="M68 451l22 10m-30 2 22 10" stroke="#e8c56f" stroke-width="5" stroke-linecap="round"/></g>
 <!-- flowing twin tails behind body -->
 <g class="seraphina-hair-back" fill="url(#${id}-hair)" stroke="#8975b9" stroke-width="2.5">
  <path d="M145 94Q58 42 30 120q-23 69 35 124 34 29 12 91 61-32 52-111-7-53 31-81z"/>
  <path d="M216 92Q304 28 333 111q26 71-35 132-33 33-7 91-61-31-54-111 5-52-31-83z"/>
  <path d="M139 83Q88 37 65 77q-15 34 24 56 22 13 27 39-3-47 23-67z" opacity=".7"/>
  <path d="M222 83q52-46 75-6 15 34-24 56-22 13-27 39 3-47-24-67z" opacity=".7"/>
 </g>
 <!-- legs and boots -->
 <g class="seraphina-legs"><path d="M145 389l-5 91q-4 22 18 24l22-3-3-22-5-92zm67 0 6 91q4 22-18 24l-22-3 3-22 5-92z" fill="url(#${id}-skin)" stroke="#c69e9b" stroke-width="2"/><path d="M140 476l-4 32q17 15 49 5l-3-20-22 7-6-21zm83 0 4 32q-17 15-49 5l3-20 22 7 6-21z" fill="#76669a" stroke="url(#${id}-gold)" stroke-width="4"/><path d="M138 502l46 0m-3 0 42 0" stroke="#f8e7b8" stroke-width="3"/></g>
 <!-- dress silhouette -->
 <g class="seraphina-dress"><path d="M137 247q-34 47-56 154 46 44 100 31 54 13 99-31-22-107-57-154z" fill="url(#${id}-cloth)" stroke="#9a83bb" stroke-width="3"/>
  <path d="M135 278q-22 70-42 123 42 24 87 13l1-112zm90 0q22 70 42 123-42 24-87 13l-1-112z" fill="#c7b3e5" opacity=".65"/>
  <path d="M86 432q43 24 94 10 51 14 94-10l-8 25q-42 24-86 12-44 12-86-12z" fill="#fff" stroke="url(#${id}-gold)" stroke-width="4"/>
  <path d="M112 320l24 20-10 67m122-87-24 20 10 67" fill="none" stroke="#fff" stroke-width="5" opacity=".85"/>
  <path d="M180 296l-17 44 17 28 17-28z" fill="#8f78b9" stroke="url(#${id}-gold)" stroke-width="3"/><path d="M180 302v54" stroke="#fff1c7" stroke-width="3"/>
 </g>
 <!-- torso, sleeves and collar -->
 <g class="seraphina-body"><path d="M142 183q-22 18-24 62l20 28 42-12 42 12 20-28q-2-44-24-62l-31-13z" fill="url(#${id}-cloth)" stroke="#9a83bb" stroke-width="3"/>
  <path d="M151 177q29 17 58 0l13 30q-42 31-84 0z" fill="#77679b" stroke="url(#${id}-gold)" stroke-width="3"/>
  <path d="M151 190l29 21 29-21-8-14h-42z" fill="#fff" stroke="#d9bd79" stroke-width="3"/>
  <path d="M140 197q-27 0-40 31l-13 37q17 20 38 13l24-43zm80 0q27 0 40 31l13 37q-17 20-38 13l-24-43z" fill="url(#${id}-cloth)" stroke="#a18abd" stroke-width="3"/>
  <path d="M93 258l-9 10 14 12 9-12m155-10 9 10-14 12-9-12" fill="none" stroke="url(#${id}-gold)" stroke-width="5"/>
  <path d="M145 218q35 28 70 0l-9 45q-26 15-52 0z" fill="#8e79b5" stroke="url(#${id}-gold)" stroke-width="3"/>
  <path d="M180 222l-12 22 12 24 12-24z" fill="#a98ce5" stroke="#fff2c7" stroke-width="3"/>
  <path d="M158 278q22 12 44 0" fill="none" stroke="#fff" stroke-width="4"/>
 </g>
 <!-- neck, face and ears -->
 <path d="M163 151v34q17 17 34 0v-34z" fill="url(#${id}-skin)"/>
 <path d="M128 104q4-60 52-61 54 0 56 62l-8 61q-15 35-48 36-34-2-48-36z" fill="url(#${id}-skin)" stroke="#d9a9a2" stroke-width="2.5"/>
 <g class="seraphina-face"><path d="M142 129q15-17 32-2m18 0q17-15 32 2" fill="none" stroke="#77659c" stroke-width="5" stroke-linecap="round"/>
  <path d="M145 133q14-14 27 0 2 18-14 18-15-1-13-18m38 0q14-14 27 0 2 18-14 18-15-1-13-18" fill="#fff"/>
  <ellipse cx="159" cy="140" rx="7" ry="10" fill="#8767bb"/><ellipse cx="197" cy="140" rx="7" ry="10" fill="#8767bb"/><ellipse cx="159" cy="142" rx="3" ry="6" fill="#322a47"/><ellipse cx="197" cy="142" rx="3" ry="6" fill="#322a47"/><circle cx="161" cy="136" r="3" fill="#fff"/><circle cx="199" cy="136" r="3" fill="#fff"/>
  <path d="M179 149l-3 9 5 2m-10 13q10 8 20 0" fill="none" stroke="#bd8588" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="143" cy="161" rx="10" ry="5" fill="#e99caa" opacity=".35"/><ellipse cx="213" cy="161" rx="10" ry="5" fill="#e99caa" opacity=".35"/>
 </g>
 <!-- fringe and twin-tail ribbons -->
 <g class="seraphina-hair-front" fill="url(#${id}-hair)" stroke="#8c79b8" stroke-width="2.5">
  <path d="M125 115q-6-72 54-79 61 4 61 77-20-24-38-37-19 33-44 39-14-20-33-10z"/>
  <path d="M160 45q-32 31-22 80 18-18 28-44 9 31 24 40 16-30 13-62-15 21-25 26-7-25-18-40z" fill="#d8c8f2"/>
  <path d="M130 82q-32-19-50 9 21 1 31 23m117-32q32-19 50 9-21 1-31 23" fill="none" stroke="url(#${id}-gold)" stroke-width="6"/>
 </g>
 <!-- floral star hair ornament -->
 <g class="seraphina-ornament"><path d="M126 83q-20-24-29 0 10 19 29 0m0 0q20-24 29 0-10 19-29 0m0 0q-20 24 0 30 20-6 0-30" fill="#fff" stroke="url(#${id}-gold)" stroke-width="3"/><circle cx="126" cy="83" r="8" fill="#b69be5" stroke="#fff" stroke-width="2"/><path d="M125 63l7 14 15 7-15 7-7 14-7-14-15-7 15-7z" fill="url(#${id}-gold)" stroke="#fff5d5" stroke-width="2"/><circle cx="126" cy="83" r="3" fill="#fff"/></g>
 <g class="seraphina-jewels" fill="url(#${id}-gold)" stroke="#fff5d8" stroke-width="1.5"><path d="M180 270l-10 13 10 17 10-17z"/><circle cx="180" cy="286" r="4" fill="#9c83d0"/><circle cx="144" cy="204" r="4"/><circle cx="216" cy="204" r="4"/></g>
 <g class="seraphina-sparkles" fill="#fff"><path d="M50 300v18m-9-9h18M300 220v16m-8-8h16M290 420v14m-7-7h14"/><circle cx="58" cy="180" r="4"/><circle cx="310" cy="330" r="3"/></g>
 </svg>`;
}

export function renderCharacterArt(c){
 if(c.id==="seraphina")return renderSeraphinaArt(c);
 const p=designs[c.id]||designs.luna, uid="fc-"+c.id;
 const male=p.gender==="m";
 const backHair=hairShape(p.style,`url(#${uid}-hair)`,p.hair);
 const frontHair={
  long:`<path d="M43 79Q35 26 83 23q39-1 49 36-19-13-34-20-12 22-51 28l-3 29z" fill="url(#${uid}-hair)"/><path d="M55 42q16 9 28-5-4 18-26 24" fill="${p.light}" opacity=".65"/>`,
  short:`<path d="M43 75Q43 30 84 27q34-2 48 27-18-8-34-16-17 18-53 22z" fill="url(#${uid}-hair)"/>`,
  ponytail:`<path d="M43 77Q38 29 85 24q40-1 47 37-18-13-33-17-17 19-52 23z" fill="url(#${uid}-hair)"/>`,
  bob:`<path d="M43 76Q38 27 85 24q40-1 48 38-17-13-32-18-17 20-54 24z" fill="url(#${uid}-hair)"/>`,
  fringe:`<path d="M42 77Q38 25 85 23q39-1 49 38-22-11-31-21-18 25-59 29z" fill="url(#${uid}-hair)"/>`,
  twin:`<path d="M43 78Q37 27 85 23q40-1 48 38-17-12-32-18-17 19-55 24z" fill="url(#${uid}-hair)"/>`,
  spiky:`<path d="M41 79l-4-28 21 11-1-27 24 17 13-25 10 25 21-15-3 30 13-4-11 19q-34-13-55 0z" fill="url(#${uid}-hair)"/>`
 }[p.style];
 const outfit=male
  ? `<path d="M35 230q3-64 38-72h30q39 8 42 72z" fill="url(#${uid}-cloth)" stroke="${p.hair}" stroke-width="2"/><path d="M55 165l33 31 34-31-10-12H65z" fill="${p.accent}"/><path d="M88 188l-10 42h20z" fill="#fff" opacity=".9"/><path d="M42 190l-15 40h25l18-55zm91 0 15 40h-25l-18-55z" fill="${p.hair}" opacity=".75"/>`
  : `<path d="M34 230q5-64 39-73h30q37 9 43 73z" fill="url(#${uid}-cloth)" stroke="${p.hair}" stroke-width="2"/><path d="M54 163l34 29 34-29-10-12H65z" fill="${p.accent}"/><path d="M88 193l-35 37h70z" fill="${p.light}" opacity=".4"/><path d="M43 190l-16 40h28l17-54zm90 0 16 40h-28l-17-54z" fill="${p.cloth}" stroke="${p.hair}" stroke-opacity=".25"/>`;
 const weapon=p.role==="sword"?`<g class="art-weapon"><path d="M145 104l12-45 7-7-2 14-12 43z" fill="#e9edf5" stroke="#9b8d82"/><path d="M141 111l15-5 4 5-15 5z" fill="${p.accent}"/><path d="M150 115l-5 12" stroke="#9a7856" stroke-width="4"/></g>`
 :p.role==="bow"?`<g class="art-weapon"><path d="M147 69q35 49 0 96" fill="none" stroke="${p.accent}" stroke-width="3"/><path d="M147 69l0 96" stroke="#fff" stroke-width="1"/></g>`
 :p.role==="spear"?`<g class="art-weapon"><path d="M151 49l-5 161" stroke="#9c805e" stroke-width="4"/><path d="M151 40l-9 19 9-5 9 5z" fill="#e7edf2" stroke="${p.accent}"/></g>`
 :p.role==="shield"?`<g class="art-weapon"><path d="M24 117l18-8 18 8-3 27q-15 18-30 0z" fill="${p.accent}" stroke="#fff" stroke-width="2"/><path d="M42 114v39m-16-19h32" stroke="#fff" stroke-width="2"/></g>`
 :p.role==="mage"?`<g class="art-weapon"><path d="M146 80v112" stroke="#9b866d" stroke-width="4"/><circle cx="146" cy="73" r="12" fill="${p.light}" stroke="${p.accent}" stroke-width="3"/><path d="M146 61v24m-12-12h24" stroke="#fff" stroke-width="2"/></g>`
 :`<g class="art-weapon"><path d="M145 130q-18-18-4-34 17 7 10 27" fill="${p.light}" stroke="${p.accent}" stroke-width="2"/></g>`;
 const faceY=male?89:91;
 const eyes=male
  ?`<path d="M56 81q12-10 23-1m7 0q12-9 23 1" fill="none" stroke="${p.hair}" stroke-width="3.5" stroke-linecap="round"/><path d="M58 84q10-8 19 0 2 8-9 9-9-1-10-9zm28 0q10-8 19 0 2 8-9 9-9-1-10-9z" fill="#fff"/><ellipse cx="69" cy="87" rx="4.2" ry="5.2" fill="${p.eye}"/><ellipse cx="95" cy="87" rx="4.2" ry="5.2" fill="${p.eye}"/><ellipse cx="69" cy="88" rx="2" ry="3.1" fill="#382f3b"/><ellipse cx="95" cy="88" rx="2" ry="3.1" fill="#382f3b"/><circle cx="70.5" cy="84.5" r="1.8" fill="#fff"/><circle cx="96.5" cy="84.5" r="1.8" fill="#fff"/>`
  :`<path d="M55 81q12-12 24-1m6 0q12-11 24 1" fill="none" stroke="${p.hair}" stroke-width="3.8" stroke-linecap="round"/><path d="M58 84q10-9 20 0 2 9-10 10-9-1-10-10zm28 0q10-9 20 0 2 9-10 10-9-1-10-10z" fill="#fff"/><ellipse cx="69" cy="87" rx="4.7" ry="5.8" fill="${p.eye}"/><ellipse cx="97" cy="87" rx="4.7" ry="5.8" fill="${p.eye}"/><ellipse cx="69" cy="88" rx="2.2" ry="3.5" fill="#382f3b"/><ellipse cx="97" cy="88" rx="2.2" ry="3.5" fill="#382f3b"/><circle cx="70.8" cy="84.5" r="2" fill="#fff"/><circle cx="98.8" cy="84.5" r="2" fill="#fff"/><path d="M59 91q9 6 19 0m9 0q9 6 19 0" fill="none" stroke="${p.eye}" stroke-opacity=".55" stroke-width="1"/>`;
 const ornament=(ornaments[p.ornament]||ornaments.star).replaceAll("ACCENT",p.accent);
 return `<svg class="character-art" viewBox="0 0 180 240" role="img" aria-label="${c.name}、${c.title}のキャラクターイラスト" xmlns="http://www.w3.org/2000/svg">
 <defs><linearGradient id="${uid}-hair" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.light}"/><stop offset="1" stop-color="${p.hair}"/></linearGradient><linearGradient id="${uid}-cloth" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".48" stop-color="${p.cloth}"/><stop offset="1" stop-color="${p.hair}"/></linearGradient><linearGradient id="${uid}-skin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff0e4"/><stop offset=".55" stop-color="#f6d5c7"/><stop offset="1" stop-color="#dfa99e"/></linearGradient><linearGradient id="${uid}-metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff4cf"/><stop offset=".5" stop-color="${p.accent}"/><stop offset="1" stop-color="#9a704a"/></linearGradient><radialGradient id="${uid}-halo"><stop stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="${p.light}" stop-opacity=".1"/></radialGradient></defs>
 <ellipse cx="89" cy="226" rx="63" ry="9" fill="${p.hair}" opacity=".13"/><circle cx="89" cy="91" r="81" fill="url(#${uid}-halo)"/><circle cx="89" cy="91" r="72" fill="none" stroke="${p.accent}" stroke-opacity=".24" stroke-dasharray="2 7"/>
 <g class="art-body">${outfit}<path d="M76 128h25v31q-12 9-25 0z" fill="#f0c7b8"/><path d="M78 149l11 10 11-10" fill="none" stroke="${p.accent}" stroke-width="2"/><path d="M35 229q18-13 31-13l22 12 22-12q14 0 31 13" fill="none" stroke="url(#${uid}-metal)" stroke-width="3"/><path d="M49 176l10 47m68-47-10 47" fill="none" stroke="${p.accent}" stroke-width="2" opacity=".85"/><path d="M88 194l-5 12 5 8 5-8z" fill="url(#${uid}-metal)" stroke="#fff4d4" stroke-width="1"/><circle cx="88" cy="202" r="3" fill="#fff8dc"/><path d="M67 166q21 13 42 0" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="2"/></g>
 ${weapon}
 <g class="art-head"><g class="art-hair-back">${backHair}</g>
 <path d="M49 72q-1-37 39-40 40 2 42 42l-7 42q-10 25-34 26-26-2-35-27z" fill="url(#${uid}-skin)" stroke="#d6a99d" stroke-width="1.3"/>
 <g class="art-face"><path d="M57 100q-6 8-1 16" fill="none" stroke="#e6b8aa" stroke-width="1.2"/><path d="M121 100q6 8 1 16" fill="none" stroke="#e6b8aa" stroke-width="1.2"/><ellipse cx="60" cy="101" rx="8" ry="4" fill="#e99e9e" opacity=".3"/><ellipse cx="118" cy="101" rx="8" ry="4" fill="#e99e9e" opacity=".3"/></g>
 <g class="art-eyes">${eyes}</g><path d="M84 96l-2 7 4 1" fill="none" stroke="#d49c91" stroke-width="1.1" stroke-linecap="round" opacity=".75"/><path d="M79 116q9 5 18 0" fill="none" stroke="#e8a5a0" stroke-width="1.4" stroke-linecap="round" opacity=".7"/><g class="art-eyelids" stroke="${p.hair}" stroke-width="3.2" stroke-linecap="round" fill="none"><path d="M58 85q10-8 19 0m10 0q10-8 19 0"/></g><g class="art-mouth"><path d="M83 111q6 7 12 0" fill="none" stroke="#b8757b" stroke-width="1.8" stroke-linecap="round"/><path d="M86 114q3 2 6 0" fill="none" stroke="#e7a2a0" stroke-width="1" stroke-linecap="round"/></g>
 <g class="art-hair-front">${frontHair}<g class="art-hair-strands"><path d="M70 35q-12 18-9 39m34-43q12 17 10 34" fill="none" stroke="${p.light}" stroke-opacity=".62" stroke-width="1.8" stroke-linecap="round"/></g></g><g class="art-accessory">${ornament}<path d="M48 70q-8 17-3 34m83-34q8 17 3 34" fill="none" stroke="${p.accent}" stroke-width="1.5" opacity=".7"/><circle cx="48" cy="106" r="3" fill="url(#${uid}-metal)"/><circle cx="128" cy="106" r="3" fill="url(#${uid}-metal)"/></g></g>
 <g class="art-glimmer" fill="#fff"><circle cx="35" cy="70" r="2"/><circle cx="145" cy="137" r="2.5"/><path d="M28 151v8m-4-4h8M151 25v8m-4-4h8" stroke="#fff" stroke-width="1.5"/></g>
 </svg>`;
}
