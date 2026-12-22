const palettes={
 slime:{main:"#8ac9b0",light:"#d8f4d9",dark:"#4e9b88",eye:"#425d66"},
 wolf:{main:"#8d8da7",light:"#d9d6e8",dark:"#555b78",eye:"#e6b56e"},
 guardian:{main:"#b8a58b",light:"#eee0c5",dark:"#786d68",eye:"#f4c879"}
};
export function renderEnemyArt(enemy){
 const p=palettes[enemy.id]||palettes.slime;
 const uid="enemy-"+(enemy.id||"slime");
 let body="";
 if(enemy.id==="wolf"){
  body=`<path d="M25 90 12 61 39 70 54 48 73 67 108 62 132 81 153 73 145 111 126 131 48 131 31 115z" fill="url(#${uid}-body)" stroke="${p.dark}" stroke-width="3" stroke-linejoin="round"/><path d="m31 108-8 35 25-12 9 13 11-15m48-22 16 32-25-9-9 13-8-15" fill="${p.dark}"/><path d="m45 71-3-35 27 25m38 2 25-28-3 39" fill="${p.main}" stroke="${p.dark}" stroke-width="3" stroke-linejoin="round"/><path d="m51 47 12 17-17-7m67-4-13 17 18-8" fill="${p.light}"/><path d="M63 91q9-7 17 0m20 0q9-7 17 0" fill="none" stroke="${p.eye}" stroke-width="5" stroke-linecap="round"/><path d="M83 107q10 8 20 0" fill="none" stroke="${p.dark}" stroke-width="3" stroke-linecap="round"/>`;
 }else if(enemy.id==="guardian"){
  body=`<path d="m44 66 15-22h49l17 22 8 66H34z" fill="url(#${uid}-body)" stroke="${p.dark}" stroke-width="4" stroke-linejoin="round"/><path d="m58 48 8-24 18 15 18-15 9 24" fill="${p.main}" stroke="${p.dark}" stroke-width="3" stroke-linejoin="round"/><path d="m45 76-25 19 15 29 18-15m73-33 25 19-15 29-18-15" fill="${p.main}" stroke="${p.dark}" stroke-width="4" stroke-linejoin="round"/><path d="M61 84h18m20 0h18" stroke="${p.eye}" stroke-width="7" stroke-linecap="round"/><path d="m88 94-9 18h18z" fill="${p.light}" stroke="${p.dark}" stroke-width="2"/><path d="m60 126 28 12 29-12" fill="none" stroke="${p.dark}" stroke-width="4"/><path d="m88 42 0 93" stroke="${p.light}" stroke-width="3" opacity=".6"/>`;
 }else{
  body=`<path d="M88 29C59 29 33 55 35 88c2 33 23 53 53 53s51-20 53-53c2-33-24-59-53-59z" fill="url(#${uid}-body)" stroke="${p.dark}" stroke-width="3"/><path d="M49 57q15-20 33-15M96 42q23-6 37 16" fill="none" stroke="${p.light}" stroke-width="8" stroke-linecap="round" opacity=".8"/><ellipse cx="68" cy="88" rx="7" ry="10" fill="${p.eye}"/><ellipse cx="108" cy="88" rx="7" ry="10" fill="${p.eye}"/><circle cx="70" cy="85" r="2.5" fill="#fff"/><circle cx="110" cy="85" r="2.5" fill="#fff"/><path d="M78 111q10 8 20 0" fill="none" stroke="${p.dark}" stroke-width="3" stroke-linecap="round"/><path d="M40 113q-14 8-5 20m101-20q14 8 5 20" fill="none" stroke="${p.light}" stroke-width="6" stroke-linecap="round"/>`;
 }
 return `<svg class="enemy-art" viewBox="0 0 176 160" role="img" aria-label="${enemy.name}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${uid}-body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.light}"/><stop offset=".55" stop-color="${p.main}"/><stop offset="1" stop-color="${p.dark}"/></linearGradient><radialGradient id="${uid}-aura"><stop stop-color="${p.light}" stop-opacity=".8"/><stop offset="1" stop-color="${p.light}" stop-opacity="0"/></radialGradient></defs><ellipse cx="88" cy="139" rx="59" ry="12" fill="${p.dark}" opacity=".18"/><ellipse class="enemy-aura" cx="88" cy="83" rx="79" ry="76" fill="url(#${uid}-aura)"/><g class="enemy-creature">${body}</g></svg>`;
}
