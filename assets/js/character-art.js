const palettes={
  luna:{hair:"#8c78b9",light:"#d9c8f4",eye:"#7864b8",cloth:"#f4edf9",accent:"#d7b56f"},
  kael:{hair:"#a95b42",light:"#efb47b",eye:"#b87545",cloth:"#f3e4d5",accent:"#d49a4e"},
  sylph:{hair:"#72a68b",light:"#c4e3bd",eye:"#679c8b",cloth:"#e9f2e8",accent:"#c4b16b"},
  mira:{hair:"#547fa9",light:"#a9d4e9",eye:"#5796b5",cloth:"#e6f0f7",accent:"#d6c1e9"},
  noct:{hair:"#51466e",light:"#a89abf",eye:"#9a83c8",cloth:"#e9e5f0",accent:"#c6a8df"},
  aria:{hair:"#b9798e",light:"#f0c1c8",eye:"#8baf83",cloth:"#f8e9e7",accent:"#d9b86f"},
  rion:{hair:"#527c9c",light:"#a7d1e6",eye:"#5d9fba",cloth:"#e8f0f4",accent:"#d8bd83"}
};
export function renderCharacterArt(c){
  const p=palettes[c.id]||palettes.luna, id="art-"+c.id;
  return `<svg class="character-art" viewBox="0 0 160 180" role="img" aria-label="${c.name}のキャラクターイラスト" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="${id}-hair" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.light}"/><stop offset="1" stop-color="${p.hair}"/></linearGradient><linearGradient id="${id}-cloth" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="${p.cloth}"/></linearGradient><radialGradient id="${id}-bg"><stop stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="${p.light}" stop-opacity=".12"/></radialGradient></defs>
  <ellipse cx="80" cy="166" rx="62" ry="12" fill="${p.hair}" opacity=".12"/><circle cx="80" cy="75" r="67" fill="url(#${id}-bg)"/>
  <g class="art-body"><path d="M29 180q4-48 31-55h40q27 7 31 55" fill="url(#${id}-cloth)" stroke="${p.hair}" stroke-opacity=".38" stroke-width="2"/><path d="m58 127 22 19 22-19-8-9H66z" fill="${p.accent}" opacity=".9"/><path d="M70 112h20v23q-10 10-20 0z" fill="#f1c6b5"/><path d="M45 180q7-39 35-42 28 3 35 42" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/></g>
  <g class="art-hair-back"><path d="M43 83Q27 24 79 18q55-2 42 70l-4 47q-17 16-26-2l-3-35H62l-5 38q-17 14-22-5z" fill="url(#${id}-hair)" stroke="${p.hair}" stroke-width="2"/></g>
  <path d="M48 69q-2-37 31-39 34 0 35 39l-6 37q-8 20-28 21-22-2-30-23z" fill="#f6d4c5" stroke="#d6a99d" stroke-width="1.2"/>
  <g class="art-eyes"><path d="M60 79q8-8 16 0" fill="none" stroke="${p.eye}" stroke-width="3" stroke-linecap="round"/><path d="M86 79q8-8 16 0" fill="none" stroke="${p.eye}" stroke-width="3" stroke-linecap="round"/><ellipse cx="69" cy="83" rx="3" ry="4" fill="${p.eye}"/><ellipse cx="95" cy="83" rx="3" ry="4" fill="${p.eye}"/><circle cx="70" cy="82" r="1.2" fill="white"/><circle cx="96" cy="82" r="1.2" fill="white"/></g>
  <path d="M76 99q4 4 8 0" fill="none" stroke="#c47f80" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="57" cy="94" rx="7" ry="3" fill="#e99e9e" opacity=".35"/><ellipse cx="105" cy="94" rx="7" ry="3" fill="#e99e9e" opacity=".35"/>
  <g class="art-hair-front"><path d="M45 77Q35 28 78 23q43-5 43 43-12-14-26-22-12 18-47 21l-2 23z" fill="url(#${id}-hair)" stroke="${p.hair}" stroke-width="2"/><path d="M53 45q18 5 27-7-4 18-27 27" fill="${p.light}" opacity=".7"/><path d="M91 34q-1 19 19 32-18-6-24-19" fill="${p.light}" opacity=".7"/></g>
  <g class="art-accessory"><path d="M111 50l5-11 5 11 11 5-11 5-5 11-5-11-11-5z" fill="${p.accent}" stroke="#fff" stroke-width="1.5"/><circle cx="116" cy="55" r="3" fill="#fff8df"/></g>
  </svg>`;
}
