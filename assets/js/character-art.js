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
export function renderCharacterArt(c){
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
