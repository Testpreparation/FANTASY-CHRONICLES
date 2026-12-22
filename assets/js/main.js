import { CHARACTERS, ENEMIES } from "./data.js";
import { renderCharacterArt } from "./character-art.js";
import { renderEnemyArt } from "./enemy-art.js";
import { ELEMENTS, ELEMENT_INFO, calculateElementalDamage, getElementMultiplier, getAdvantageElement, calculateIncomingDamage, selectEnemyTargets, tickPoison, tickBurn, getEnemyAttackPattern, getBossPhase } from "./battle-rules.js";
import { loadGame, saveGame, exportGame, importGame } from "./storage.js";
import { ELEMENT_MATERIALS, getLevelUpCost, spendLevelUpResources, getSkillUpgradeCost, spendSkillUpgradeResources, grantQuestRewards } from "./economy.js";
import { MAX_PLAYER_LEVEL, MAX_CHARACTER_RANK, MAX_CHARACTER_STARS, EQUIPMENT_SLOTS, GACHA_COST, TEN_GACHA_COST, GACHA_PITY, GACHA_FEATURED_ID, GACHA_RATES, rollRarity, chooseCharacter, rollSummonBatch, getDuplicateShardReward, getStarUpgradeCost, equipRankPiece } from "./progression.js";
let state=loadGame();
let battle=null;
let auto=true;
let battleSpeed=1;
let autoTimer=null;
let battleTickBusy=false;
let featuredIndex=0;
let summonRevealTimers=[];
let summonAnimationToken=0;
let characterElementFilter="all";
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const character=id=>CHARACTERS.find(c=>c.id===id);
const characterRank=id=>state.characterRanks?.[id]?.rank||1;
const characterStat=(c,level,stat)=>{const rank=characterRank(c.id),stars=state.characterStars?.[c.id]||c.rarity;const base=c[stat]||0;const levelGrowth=stat==="hp"?35:stat==="atk"?8:5;const rankGrowth=stat==="hp"?40:stat==="atk"?3:2;const starRate=stat==="hp"?.04:stat==="atk"?.05:.035;return Math.round((base+Math.max(0,level-1)*levelGrowth+Math.max(0,rank-1)*rankGrowth)*(1+Math.max(0,stars-1)*starRate));};
const owned=()=>state.owned.map(character).filter(Boolean);
function persist(){saveGame(state);renderStatus();}
function renderStatus(){
  $("#player-rank").textContent=state.rank;$("#player-rank-cap").textContent=MAX_PLAYER_LEVEL;$("#player-exp").textContent=state.exp.toLocaleString("ja-JP");$("#gacha-points").textContent=state.gachaPoints;$("#gacha-pity-remaining").textContent=Math.max(0,GACHA_PITY-state.gachaPoints);$("#exchange-points").disabled=state.gachaPoints<GACHA_PITY;$("#gem-count").textContent=state.gems;$("#gacha-gems").textContent=state.gems;
  $("#guild-battles").textContent=state.wins;$("#guild-summons").textContent=state.summons;$("#guild-level").textContent=state.rank;
  $("#collection-count").textContent=state.owned.length;$("#collection-total").textContent=CHARACTERS.length;
  $("#resource-gold").textContent=state.resources.gold.toLocaleString("ja-JP");
  $("#resource-books").textContent=state.resources.expBooks.toLocaleString("ja-JP");
  $("#resource-skills").textContent=state.resources.skillMaterials.toLocaleString("ja-JP");
  $("#guild-resource-gold").textContent=state.resources.gold.toLocaleString("ja-JP");
  $("#guild-resource-books").textContent=state.resources.expBooks.toLocaleString("ja-JP");
  $("#guild-resource-skills").textContent=state.resources.skillMaterials.toLocaleString("ja-JP");
  $("#resource-rank-materials").textContent=state.resources.rankMaterials.toLocaleString("ja-JP");
  $("#guild-resource-rank-materials").textContent=state.resources.rankMaterials.toLocaleString("ja-JP");
  $("#resource-crystals").innerHTML=ELEMENT_MATERIALS.map(element=>`<span class="resource-crystal element-tone-${ELEMENT_INFO[element].tone}" title="${element}属性結晶">${ELEMENT_INFO[element].symbol} ${state.resources.elementCrystals[element]}</span>`).join("");
  $("#resource-crystals-copy").innerHTML=ELEMENT_MATERIALS.map(element=>`<span class="resource-crystal element-tone-${ELEMENT_INFO[element].tone}">${ELEMENT_INFO[element].symbol} ${element} ${state.resources.elementCrystals[element]}</span>`).join("");
  $("#party-count").textContent=state.party.length;
  renderAdventure();
  renderGachaHistory();
}
function renderGachaHistory(){
  const target=$("#gacha-history");
  if(!target)return;
  const history=state.gachaHistory||[];
  target.innerHTML=history.length?history.slice(0,10).map(entry=>{
    const c=character(entry.characterId);if(!c)return "";
    const date=new Date(entry.timestamp||0);
    const time=Number.isNaN(date.getTime())?"":date.toLocaleString("ja-JP",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"});
    return `<div class="gacha-history-row"><span class="history-rarity rarity-${entry.rarity}">★${entry.rarity}</span><b>${c.name}</b>${entry.isPickup?'<em>PICK UP</em>':""}<small>${time}</small></div>`;
  }).join(""):'<p class="gacha-history-empty">召喚履歴はまだありません。</p>';
}
function renderAdventure(){
  const status=$("#quest-log-status");
  if(status){status.textContent=state.cleared?"踏破済み":"未踏破";status.classList.toggle("is-cleared",Boolean(state.cleared));}
  const start=$("#start-battle");
  if(start)start.innerHTML=state.cleared?"もう一度挑戦 <span>›</span>":"クエストに出発 <span>›</span>";
}
function portrait(c,size=""){return `<div class="portrait ${c.tone||""} ${size}" data-character-art="${c.id}">${renderCharacterArt(c)}</div>`;}
function elementBadge(element){const info=ELEMENT_INFO[element];return info?`<span class="element-badge element-tone-${info.tone}"><span aria-hidden="true">${info.symbol}</span>${info.name}</span>`:`<span class="element-badge">無属性</span>`;}
function renderHome(){
  const party=state.party.map(character).filter(Boolean);
  if(featuredIndex>=party.length)featuredIndex=0;
  const featured=party[featuredIndex]||character("luna");
  $("#home-featured-character").innerHTML=featured?`<div class="home-featured-art" data-home-react>${renderCharacterArt(featured)}</div><div class="home-featured-caption"><b>${featured.name}</b><small>${featured.title}</small></div><div class="home-featured-controls"><button type="button" data-home-character="prev" aria-label="前のキャラクター">‹</button><span>${party.length?featuredIndex+1:1} / ${Math.max(party.length,1)}</span><button type="button" data-home-character="next" aria-label="次のキャラクター">›</button></div>`:"";
  $("#home-party").innerHTML=party.map(c=>`<div class="party-card">${portrait(c)}<b>${c.name}</b><small>★ ${state.characterStars[c.id]||c.rarity} · ${c.role}</small></div>`).join("");
}
$("#home-featured-character").addEventListener("click",e=>{
  const control=e.target.closest("[data-home-character]");
  if(control){
    const length=state.party.length||1;
    featuredIndex=(featuredIndex+(control.dataset.homeCharacter==="next"?1:-1)+length)%length;
    renderHome();
    return;
  }
  const art=e.target.closest("[data-home-react]");
  if(art){art.classList.remove("is-reacting");void art.offsetWidth;art.classList.add("is-reacting");}
});
function renderCharacters(){
  const filters=$("#character-element-filters");
  if(filters){
    filters.innerHTML=[`<button type="button" class="element-filter ${characterElementFilter==="all"?"is-selected":""}" data-element-filter="all" aria-pressed="${characterElementFilter==="all"}">すべて</button>`,...ELEMENTS.map(element=>{const info=ELEMENT_INFO[element];return `<button type="button" class="element-filter ${characterElementFilter===element?"is-selected":""}" data-element-filter="${element}" aria-pressed="${characterElementFilter===element}"><span aria-hidden="true">${info.symbol}</span>${element}</button>`;})].join("");
  }
  const characters=owned().filter(c=>characterElementFilter==="all"||c.element===characterElementFilter);
  $("#character-grid").innerHTML=characters.map(c=>`<article class="character-card">${portrait(c)}<div class="rarity">${"★".repeat(state.characterStars[c.id]||c.rarity)}${"☆".repeat(MAX_CHARACTER_STARS-(state.characterStars[c.id]||c.rarity))}</div><h3>${c.name}</h3><div class="character-card-meta">${elementBadge(c.element)}<span>${c.role}</span></div><p>${c.title}</p><small class="party-state">${state.party.includes(c.id)?"編成中":"待機中"}</small><button class="secondary-button" data-character="${c.id}">詳細を見る</button></article>`).join("");
  if(!characters.length)$("#character-grid").innerHTML=`<p class="empty-collection">この属性の仲間はまだいません。</p>`;
}
$("#character-element-filters")?.addEventListener("click",e=>{
  const filter=e.target.closest("[data-element-filter]");
  if(!filter)return;
  characterElementFilter=filter.dataset.elementFilter;
  renderCharacters();
});
function navigate(screen){
  $$(".screen").forEach(el=>el.classList.toggle("active",el.dataset.screen===screen));
  $$(".nav-item").forEach(el=>el.classList.toggle("selected",el.dataset.navigate===screen));
  if(screen==="home")renderHome();if(screen==="characters")renderCharacters();if(screen==="adventure")renderAdventure();
  if(screen==="battle"&&!battle)navigate("adventure");
  $("#main-view").focus({preventScroll:true});window.scrollTo({top:0,behavior:"smooth"});
}
document.addEventListener("click",e=>{
  const nav=e.target.closest("[data-navigate]");if(nav)navigate(nav.dataset.navigate);
  const detail=e.target.closest("[data-character]");if(detail)showCharacter(detail.dataset.character);
});
function showDialog(html){$("#dialog-content").innerHTML=html;$("#result-dialog").showModal();}
$("#dialog-close").addEventListener("click",()=>$("#result-dialog").close());
function editParty(id){
  const c=character(id);
  showDialog(`<div class="eyebrow">PARTY FORMATION</div><h2>編成を変更</h2><p>${c.name}と入れ替える仲間を選んでください。</p><div class="party-replace-list">${state.party.map(slotId=>{const slot=character(slotId);return `<button class="secondary-button" data-replace="${slotId}">${slot.name} と入れ替える</button>`;}).join("")}</div>`);
  $("#dialog-content").querySelectorAll("[data-replace]").forEach(button=>button.addEventListener("click",()=>{
    const replaceId=button.dataset.replace;
    state.party=state.party.map(memberId=>memberId===replaceId?id:memberId);
    persist();
    renderHome();
    renderCharacters();
    showCharacter(id);
  }));
}
function showCharacter(id){
  const c=character(id);const level=state.levels[id]||1;
  const inParty=state.party.includes(id);
  const cost=getLevelUpCost(level);
  const skillLevel=state.skillLevels[id]||1;
  const skillCost=getSkillUpgradeCost(skillLevel);
  const stars=state.characterStars[id]||c.rarity;
  const starCost=getStarUpgradeCost(stars);
  const shards=state.characterShards[id]||0;
  const rankProgress=state.characterRanks[id]||{rank:1,equipped:0};
  const rankCost=rankProgress.rank;
  const rankMax=rankProgress.rank>=MAX_CHARACTER_RANK;
  const canLevel=level<state.rank;
  const rankSlots=Array.from({length:EQUIPMENT_SLOTS},(_,i)=>'<span class="rank-slot '+(i<rankProgress.equipped?'is-equipped':'')+'">'+(i<rankProgress.equipped?'✦':'◇')+'</span>').join("");
  showDialog(`<div class="eyebrow">CHARACTER PROFILE</div>${portrait(c,"portrait-large")}<h2>${c.name}</h2><p>${c.title}<br>${elementBadge(c.element)} ／ 役割：${c.role}<br>レベル：${level} ／ プレイヤーランク上限：${state.rank}<br>HP ${characterStat(c,level,"hp")} · ATK ${characterStat(c,level,"atk")} · DEF ${characterStat(c,level,"def")}</p>${c.profile?`<section class="character-growth-panel seraphina-profile"><b>プロフィール</b><p>${c.profile}</p><small>「${c.quote||""}」</small></section>`:""}
  <section class="character-growth-panel"><b>才能開花</b><div class="growth-stars">${"★".repeat(stars)}${"☆".repeat(MAX_CHARACTER_STARS-stars)}</div><small>現在 ★${stars} ／ 最大 ★6 · 専用メモリー ${shards}個</small><button class="secondary-button" id="star-up" ${!starCost||shards<starCost?"disabled":""}>才能開花（必要 ${starCost??"—"}個）</button></section>
  <section class="character-growth-panel"><b>装備・ランク</b><strong>RANK ${rankProgress.rank} / ${MAX_CHARACTER_RANK}</strong><div class="rank-slots">${rankSlots}</div><small>装備枠 ${rankProgress.equipped}/${EQUIPMENT_SLOTS} · 装備素材 ${state.resources.rankMaterials}個（次の装備：${rankCost}個）</small><button class="secondary-button" id="rank-equip" ${rankMax||state.resources.rankMaterials<rankCost?"disabled":""}>装備を集める・装着する</button></section>
  <p><b>${c.skill} · スキルLv.${skillLevel}</b><br>${c.skillText}</p><div class="upgrade-cost skill-upgrade-cost"><b>スキル強化（最大Lv.5）</b><span>🪙 ${skillCost.gold.toLocaleString("ja-JP")} ゴールド</span><span>✦ スキル素材 × ${skillCost.skillMaterials}</span><button class="secondary-button" id="skill-up" ${skillLevel>=5?"disabled":""}>スキルを強化</button></div>${inParty?'<p class="party-state">現在パーティーに編成中</p>':'<button class="secondary-button" id="party-edit">パーティーに編成</button>'}<div class="upgrade-cost"><b>次のレベルに必要な素材</b><span>🪙 ${cost.gold.toLocaleString("ja-JP")} ゴールド</span><span>📘 経験の書 × ${cost.expBooks}</span><span>${ELEMENT_INFO[c.element].symbol} ${c.element}属性結晶 × ${cost.elementCrystals}</span><small>キャラクターレベルはプレイヤーランク（現在 ${state.rank}）まで上げられます。</small></div><button class="secondary-button" id="level-up" ${!canLevel?"disabled":""}>${canLevel?"レベルアップ":"プレイヤーランクを上げると解放"}</button>`);
  if(!inParty)$("#party-edit").addEventListener("click",()=>editParty(id));
  $("#star-up").addEventListener("click",()=>{
    const required=getStarUpgradeCost(state.characterStars[id]||c.rarity);
    if(!required||state.characterShards[id]<required)return;
    state.characterShards[id]-=required;state.characterStars[id]++;
    persist();renderCharacters();showCharacter(id);
  });
  $("#rank-equip").addEventListener("click",()=>{
    const result=equipRankPiece(state.characterRanks[id],state.resources.rankMaterials);
    if(!result)return;
    state.characterRanks[id]=result.progress;state.resources.rankMaterials=result.materials;
    persist();showCharacter(id);
  });
  $("#skill-up").addEventListener("click",()=>{
    const current=state.skillLevels[id]||1;
    if(current>=5)return;
    const next=spendSkillUpgradeResources(state.resources,current);
    if(!next){$("#dialog-content").insertAdjacentHTML("beforeend","<p class='resource-warning'>ゴールドまたはスキル素材が足りません。</p>");return;}
    state.resources=next;state.skillLevels[id]=current+1;persist();showCharacter(id);
  });
  $("#level-up").addEventListener("click",()=>{
    if(!canLevel)return;
    const next=spendLevelUpResources(state.resources,c.element,state.levels[id]||1);
    if(!next){$("#dialog-content").insertAdjacentHTML("beforeend",'<p class="resource-warning">育成素材が足りません。冒険で素材を集めてください。</p>');return;}
    state.resources=next;state.levels[id]=(state.levels[id]||1)+1;persist();showCharacter(id);
  });
}
function createBattle(){
  battleSpeed=1;
  $("#speed-toggle").textContent="倍速：1.0x";
  battle={
    wave:0,enemies:[],turn:0,finished:false,partyDefenseTurns:0,partyDefenseRate:1,nextActionAt:{},nextEnemyAt:Date.now()+2400,transitioning:false,enemyWindup:null,rewardElements:[],
    party:state.party.map(id=>{
      const c=character(id);
      const level=state.levels[id]||1;
      const max=characterStat(c,level,"hp");
      return {id,hp:max,max,gauge:0,poison:null};
    })
  };
  $("#speed-toggle").disabled=false;
  $("#speed-toggle").textContent="倍速：1.0x";
  $("#auto-toggle").disabled=false;
  $("#retreat-button").textContent="撤退";
  nextWave();navigate("battle");startAuto();
}
function nextWave(){
  if(!battle||battle.finished)return;
  if(battle.wave>=3){winBattle();return;}
  const formations=[
    [{id:"slime",scale:.5},{id:"slime",scale:.72}],
    [{id:"wolf",scale:.5},{id:"wolf",scale:.88}],
    [{id:"guardian",scale:1}]
  ];
  battle.enemies=formations[battle.wave].map((slot,index)=>{
    const base=ENEMIES.find(e=>e.id===slot.id),hp=Math.round(base.hp*slot.scale);
    return Object.assign({},base,{hp,max:hp,instance:String(battle.wave)+"-"+index,entering:true,burn:null,stunTurns:0,phase:1,enraged:false});
  });
  battle.rewardElements.push(...battle.enemies.map(enemy=>enemy.element).filter(Boolean));
  battle.transitioning=false; battle.enemyWindup=null; battle.nextEnemyAt=Date.now()+2500/battleSpeed;
  battle.party.forEach((p,index)=>battle.nextActionAt[p.id]=Date.now()+700+index*260);
  $("#wave-label").textContent="WAVE "+(battle.wave+1)+" / 3";
  $("#battle-message").textContent=battle.wave===2?"遺跡の守護者が目を覚ました！":"魔物が現れた！";
  renderBattle();
  setTimeout(()=>{if(!battle||battle.finished)return;battle.enemies.forEach(e=>e.entering=false);$$("#enemy-line .enemy").forEach(e=>e.classList.remove("is-entering"));},1050);
  if(battle.wave===2){const boss=$(".enemy-guardian .enemy-visual");if(boss)battlePulse(boss,"is-boss-entry");battleBanner("BOSS APPROACHING","boss");}
  else battleBanner("WAVE "+(battle.wave+1)+" · ENEMY APPROACH","enemy-attack");
}
function updateBossPhase(enemy){
  if(enemy.id!=="guardian")return false;
  const phase=getBossPhase(enemy.hp,enemy.max);
  if(phase===enemy.phase)return false;
  enemy.phase=phase;enemy.enraged=phase===2;
  battleBanner("GUARDIAN · PHASE "+phase,phase===2?"boss":"skill");
  return true;
}
function renderBattle(){
  if(!battle)return;
  $("#enemy-line").innerHTML=battle.enemies.map((e,index)=>{
    const status=e.id==="guardian"?`<small class="enemy-status boss-phase">PHASE ${e.phase||1}${e.enraged?" · ENRAGED":""}</small>`:e.burn&&e.burn.turns?'<small class="enemy-status burn">BURN</small>':e.stunTurns?'<small class="enemy-status stun">STUN</small>':"";
    return '<div class="enemy enemy-'+e.id+(e.entering?' is-entering':'')+'" data-enemy-instance="'+e.instance+'" style="--enemy-order:'+index+'" title="'+e.name+'"><div class="enemy-visual '+(e.enraged?'is-enraged':'')+'">'+renderEnemyArt(e)+'</div><b class="enemy-name">'+e.name+'</b><small class="enemy-element">'+(ELEMENT_INFO[e.element]?.symbol||"◇")+' '+(e.element||"無")+'属性 · 弱点 '+(getAdvantageElement(e.element)||"なし")+'</small><div class="enemy-hp"><i style="width:'+Math.max(0,e.hp/e.max*100)+'%"></i></div><small class="enemy-hp-value">'+Math.max(0,e.hp)+' / '+e.max+'</small>'+status+'</div>';
  }).join("");
  $("#battle-allies").innerHTML=battle.party.map((p,index)=>{const c=character(p.id);const lane=c.role==="タンク"?"front":c.role==="アタッカー"?"middle":"rear";return '<div class="battle-figure figure-'+p.id+' lane-'+lane+(p.hp<=0?' is-down':'')+'" data-battle-role="'+c.role+'" data-battle-figure="'+p.id+'" style="--figure-order:'+index+'" aria-label="'+c.name+'"><div class="battle-figure-art">'+renderCharacterArt(c)+'</div><span class="battle-figure-name">'+c.name+'</span></div>';}).join("");
  $("#battle-party").innerHTML=battle.party.map(p=>{const c=character(p.id);return '<button class="battle-unit '+(p.gauge>=100?'skill-ready':'')+'" data-skill="'+p.id+'" title="'+(p.gauge>=100?'タップして必殺技を発動':'TPゲージ')+'">'+portrait(c)+'<b>'+c.name+'</b><div class="hp-bar"><i style="width:'+Math.max(0,p.hp/p.max*100)+'%"></i></div><div class="skill-bar"><i style="width:'+p.gauge+'%"></i></div><small class="skill-label">'+(p.gauge>=100?'UB READY':'TP '+p.gauge+'%')+'</small><span class="unit-status">'+(p.poison?.turns>0?'<small class="status-label poison">POISON · '+p.poison.turns+'</small>':'')+(battle.partyDefenseTurns>0?'<small class="status-label defense">DEF UP · '+battle.partyDefenseTurns+'</small>':'')+'</span></button>';}).join("");
}
function battleFloat(target,text,type="damage"){
  if(!target)return;
  const node=document.createElement("span");
  node.className="battle-float "+type;
  node.textContent=text;
  target.appendChild(node);
  setTimeout(()=>node.remove(),1050);
}
function battlePulse(target,className){
  if(!target)return;
  target.classList.remove(className);
  void target.offsetWidth;
  target.classList.add(className);
  setTimeout(()=>target.classList.remove(className),620);
}
function battleEnemyDefeat(instance){
  const field=$(".battle-field"),enemy=$('[data-enemy-instance="'+instance+'"]');
  if(!field||!enemy)return;
  const bounds=enemy.getBoundingClientRect(),stage=field.getBoundingClientRect();
  const ghost=enemy.cloneNode(true);
  ghost.classList.remove("is-entering");
  ghost.classList.add("enemy-defeat-ghost");
  ghost.removeAttribute("data-enemy-instance");
  ghost.style.left=(bounds.left-stage.left)+"px";
  ghost.style.top=(bounds.top-stage.top)+"px";
  ghost.style.width=bounds.width+"px";
  ghost.style.height=bounds.height+"px";
  field.appendChild(ghost);
  setTimeout(()=>ghost.remove(),760);
}
function battleProjectile(id,kind="attack",targetInstance=""){
  const c=character(id),field=$(".battle-field"),source=$(`[data-battle-figure="${id}"]`),target=targetInstance?$('[data-enemy-instance="'+targetInstance+'"] .enemy-visual'):$(".enemy-visual");
  if(!c||!field||!source)return;
  const a=source.getBoundingClientRect(),b=target?.getBoundingClientRect(),f=field.getBoundingClientRect();
  const sx=a.left+a.width*.68-f.left,sy=a.top+a.height*.48-f.top;
  const tx=b?b.left+b.width*.5-f.left:f.width*.72,ty=b?b.top+b.height*.48-f.top:f.height*.48;
  const effect=document.createElement("span");
  effect.className=`battle-projectile weapon-${c.id} element-${c.element} role-${c.role==="アタッカー"?"attacker":c.role==="ヒーラー"?"healer":c.role==="タンク"?"tank":"support"} ${kind==="skill"?"is-special":""}`;
  effect.style.setProperty("--sx",`${sx}px`);effect.style.setProperty("--sy",`${sy}px`);
  effect.style.setProperty("--dx",`${tx-sx}px`);effect.style.setProperty("--dy",`${ty-sy}px`);
  effect.setAttribute("aria-hidden","true");field.appendChild(effect);
  setTimeout(()=>effect.remove(),kind==="skill"?900:650);
}
function enemyTelegraph(enemyId="slime",isBossSkill=false,instance=""){
  const enemy=instance?$('[data-enemy-instance="'+instance+'"] .enemy-visual'):$(".enemy-visual");
  if(!enemy)return;
  enemy.classList.remove("is-telegraph","telegraph-slime","telegraph-wolf","telegraph-guardian","is-boss-telegraph");
  void enemy.offsetWidth;
  enemy.classList.add("is-telegraph",`telegraph-${enemyId}`);
  if(isBossSkill)enemy.classList.add("is-boss-telegraph");
  setTimeout(()=>{
    enemy.classList.remove("is-telegraph","telegraph-slime","telegraph-wolf","telegraph-guardian","is-boss-telegraph");
  },420);
}
function enemyAttackMotion(id,enemyId="slime",isBossSkill=false,instance=""){
  const field=$(".battle-field"),enemy=instance?$('[data-enemy-instance="'+instance+'"] .enemy-visual'):$(".enemy-visual"),target=$(`[data-battle-figure="${id}"]`);
  if(!field||!enemy||!target)return;
  battlePulse(enemy,"is-attacking");
  const a=enemy.getBoundingClientRect(),b=target.getBoundingClientRect(),f=field.getBoundingClientRect();
  const sx=a.left+a.width*.48-f.left,sy=a.top+a.height*.58-f.top;
  const tx=b.left+b.width*.52-f.left,ty=b.top+b.height*.42-f.top;
  const strike=document.createElement("span");
  strike.className=`enemy-strike enemy-${enemyId} ${isBossSkill?"is-boss-skill":""}`;
  strike.style.setProperty("--sx",`${sx}px`);strike.style.setProperty("--sy",`${sy}px`);
  strike.style.setProperty("--dx",`${tx-sx}px`);strike.style.setProperty("--dy",`${ty-sy}px`);
  strike.setAttribute("aria-hidden","true");field.appendChild(strike);
  if(isBossSkill){
    field.classList.remove("is-boss-impact");void field.offsetWidth;field.classList.add("is-boss-impact");setTimeout(()=>field.classList.remove("is-boss-impact"),560);
    const shock=document.createElement("span");shock.className="boss-ground-shock";shock.style.setProperty("--sx",`${tx}px`);shock.style.setProperty("--sy",`${ty}px`);shock.setAttribute("aria-hidden","true");field.appendChild(shock);
    setTimeout(()=>shock.remove(),760);
  }
  setTimeout(()=>strike.remove(),isBossSkill?680:540);
}
function showVictoryPose(){
  const field=$(".battle-field"),figures=$("#battle-allies .battle-figure");
  figures.forEach((figure,index)=>{
    figure.classList.remove("is-down");
    figure.classList.add("is-victory",`victory-${figure.dataset.battleFigure}`);
    figure.style.setProperty("--victory-delay",`${index*90}ms`);
  });
  if(field){
    const glow=document.createElement("div");glow.className="victory-sparkles";glow.setAttribute("aria-hidden","true");field.appendChild(glow);
    setTimeout(()=>glow.remove(),1900);
  }
  battleBanner("VICTORY!","victory");
}
function battleSkillCutin(c){
  const field=$(".battle-field");
  if(!field||!c)return;
  field.querySelector(".battle-skill-cutin")?.remove();
  const cutin=document.createElement("div");
  cutin.className=`battle-skill-cutin skill-${c.id} element-${c.element}`;
  cutin.innerHTML=`<div class="cutin-art">${renderCharacterArt(c)}</div><div class="cutin-copy"><small>CHARACTER SKILL</small><b>${c.name}</b><strong>${c.skill}</strong></div><i class="cutin-flare" aria-hidden="true"></i>`;
  cutin.setAttribute("role","status");
  cutin.setAttribute("aria-label",`${c.name}のスキル ${c.skill}`);
  field.appendChild(cutin);
  setTimeout(()=>cutin.remove(),1120);
}
function battleBanner(text,type="skill"){
  const field=$(".battle-field");
  if(!field)return;
  const old=field.querySelector(".battle-action-banner");
  if(old)old.remove();
  const banner=document.createElement("div");
  banner.className="battle-action-banner "+type;
  banner.textContent=text;
  field.appendChild(banner);
  setTimeout(()=>banner.remove(),950);
}
function attack(){
  if(!battle||battle.finished||battle.transitioning||battleTickBusy||battle.skillResolving)return;
  battleTickBusy=true;const now=Date.now();
  try{
    let changed=false;
    const partyAttackEffects=[];
    for(const p of battle.party.filter(unit=>unit.hp>0)){
      if(now<(battle.nextActionAt[p.id]||0))continue;
      battle.nextActionAt[p.id]=now+1650/battleSpeed;
      const target=battle.enemies.find(e=>e.hp>0);if(!target)break;
      const c=character(p.id),level=state.levels[p.id]||1;
      const damage=calculateElementalDamage(characterStat(c,level,"atk"),c.element,target.element);
      p.gauge=Math.min(100,p.gauge+18);target.hp=Math.max(0,target.hp-damage);
      const figure=$('[data-battle-figure="'+p.id+'"]'),unit=$('[data-skill="'+p.id+'"]');
      battleProjectile(p.id,"attack",target.instance);
      partyAttackEffects.push({id:p.id,instance:target.instance,damage,weak:getElementMultiplier(c.element,target.element)>1});
      updateBossPhase(target);
      changed=true;
      if(target.hp<=0){battleEnemyDefeat(target.instance);battle.enemies=battle.enemies.filter(e=>e.hp>0);battleBanner(target.name+" · DEFEATED","skill");}
    }
    if(changed){
      renderBattle();
      partyAttackEffects.forEach(effect=>{
        const figure=document.querySelector('[data-battle-figure="'+effect.id+'"]');
        const unit=document.querySelector('[data-skill="'+effect.id+'"]');
        const enemy=document.querySelector('[data-enemy-instance="'+effect.instance+'"] .enemy-visual');
        if(figure)battlePulse(figure,"is-attacking");
        if(unit)battlePulse(unit,"is-attacking");
        if(enemy){battlePulse(enemy,"is-hit");battleFloat(enemy,"-"+effect.damage,effect.weak?"critical":"damage");if(effect.weak)battleFloat(enemy,"WEAKNESS","critical");}
      });
    }
    if(!battle.enemies.length){
      if(battle.wave>=2){winBattle();return;}
      if(!battle.transitioning){battle.transitioning=true;battleBanner("WAVE CLEAR","victory");setTimeout(()=>{if(battle&&!battle.finished){battle.wave++;nextWave();}},1150);}
      return;
    }
    if(battle.enemyWindup&&now>=battle.enemyWindup.resolvesAt){
      const windup=battle.enemyWindup;
      const active=battle.enemies.find(enemy=>enemy.instance===windup.instance&&enemy.hp>0);
      battle.enemyWindup=null;
      if(active){
        const standing=battle.party.filter(p=>p.hp>0),bossSkill=windup.pattern.bossSkill;
        const indexes=selectEnemyTargets(active.id,standing.map((_,i)=>i),battle.turn,bossSkill);
        const targets=indexes.map(i=>standing[i]).filter(Boolean);
        targets.forEach(p=>{
          const c=character(p.id),level=state.levels[p.id]||1;
          const multiplier=windup.pattern.multiplier;
          const damage=calculateIncomingDamage(active.atk,characterStat(c,level,"def"),multiplier,battle.partyDefenseTurns>0?battle.partyDefenseRate:1);
          p.hp=Math.max(0,p.hp-damage);
          if(windup.pattern.poison&&p.hp>0)p.poison={turns:2,damage:Math.max(8,Math.round(p.max*.035))};
          enemyAttackMotion(p.id,active.id,bossSkill,active.instance);
          const unit=$('[data-skill="'+p.id+'"]'),figure=$('[data-battle-figure="'+p.id+'"]');
          if(unit){battlePulse(unit,"is-hit");battleFloat(unit,"-"+damage,"received");}
          if(figure){battlePulse(figure,"is-hit");battleFloat(figure,"-"+damage,"received");}
          p.gauge=Math.min(100,p.gauge+10);
        });
        if(battle.partyDefenseTurns>0){battle.partyDefenseTurns--;if(!battle.partyDefenseTurns)battle.partyDefenseRate=1;}
        battle.turn++;
        battle.party.forEach(p=>{const tick=tickPoison(p);p.hp=tick.hp;p.poison=tick.poison;if(tick.damage){const unit=$('[data-skill="'+p.id+'"]');if(unit)battleFloat(unit,"-"+tick.damage,"received");}});
        renderBattle();
        if(battle.party.every(p=>p.hp<=0)){loseBattle();return;}
        battle.nextEnemyAt=now+windup.pattern.interval/battleSpeed;
      }
    }else if(!battle.enemyWindup&&now>=battle.nextEnemyAt){
      battle.enemies.forEach(enemy=>{
        const tick=tickBurn(enemy);enemy.hp=tick.hp;enemy.burn=tick.burn;updateBossPhase(enemy);
        if(tick.damage){const node=$('[data-enemy-instance="'+enemy.instance+'"] .enemy-visual');if(node)battleFloat(node,"-"+tick.damage,"critical");if(enemy.hp<=0)battleEnemyDefeat(enemy.instance);}
      });
      battle.enemies=battle.enemies.filter(enemy=>enemy.hp>0);
      if(!battle.enemies.length){
        if(battle.wave>=2){winBattle();return;}
        if(!battle.transitioning){battle.transitioning=true;renderBattle();battleBanner("WAVE CLEAR","victory");setTimeout(()=>{if(battle&&!battle.finished){battle.wave++;nextWave();}},900);}
        return;
      }
      const active=battle.enemies[0];
      if(active.stunTurns>0){
        active.stunTurns--;battleFloat($('[data-enemy-instance="'+active.instance+'"] .enemy-visual'),"STUN","critical");
        battle.nextEnemyAt=now+1400/battleSpeed;
      }else{
        const pattern=getEnemyAttackPattern(active.id,battle.turn,active.hp/active.max);
        active.phase=pattern.phase;
        active.enraged=pattern.phase===2;
        renderBattle();
        enemyTelegraph(active.id,pattern.bossSkill,active.instance);
        battleBanner(pattern.name,pattern.bossSkill?"boss":"enemy-attack");
        battle.enemyWindup={instance:active.instance,pattern,resolvesAt:now+(pattern.bossSkill?760:520)/battleSpeed};
      }
      if(active.stunTurns>0)renderBattle();
    }
  }finally{battleTickBusy=false;}
}
function useSkill(id){
  if(!battle||battle.finished||battle.skillResolving)return;
  const p=battle.party.find(x=>x.id===id);
  if(!p||p.gauge<100||p.hp<=0)return;
  const c=character(id);
  const skillLevel=state.skillLevels[id]||1;
  p.gauge=0;
  battle.skillResolving=true;
  battleTickBusy=true;
  battleSkillCutin(c);
  battleBanner("UNION BURST · "+c.name.toUpperCase(),"skill");
  setTimeout(()=>{
    if(!battle||battle.finished){battleTickBusy=false;return;}
  const healed=[];
  const cleansed=[];
  const elementalNotes=[];
  let skillDamage=0;
  if(c.element==="火"){const target=battle.enemies[0];if(target){target.burn={turns:3,damage:Math.max(18,Math.round(c.atk*(.28+.04*(skillLevel-1))))};elementalNotes.push("BURN");}}
  else if(c.element==="風"){battle.party.forEach(x=>x.gauge=Math.min(100,x.gauge+12+2*(skillLevel-1)));elementalNotes.push("TP BOOST");}
  else if(c.element==="土"){battle.partyDefenseTurns=Math.max(battle.partyDefenseTurns,3);battle.partyDefenseRate=Math.min(battle.partyDefenseRate||1,Math.max(.42,.58-.025*(skillLevel-1)));elementalNotes.push("EARTH GUARD");}
  else if(c.element==="雷"){const target=battle.enemies[0];if(target){target.stunTurns=Math.max(target.stunTurns||0,1);elementalNotes.push("STUN");}}
  else if(c.element==="水"){battle.party.forEach(x=>{if(x.poison){x.poison=null;cleansed.push(x.id);}x.gauge=Math.min(100,x.gauge+8+2*(skillLevel-1));});elementalNotes.push("PURIFY");}
  else if(c.element==="光"){battle.party.forEach(x=>{const before=x.hp;x.hp=Math.min(x.max,x.hp+Math.round(x.max*(.12+.02*(skillLevel-1))));if(x.hp>before)healed.push({id:x.id,amount:x.hp-before});});elementalNotes.push("BLESSING");}
  else if(c.element==="闇"){const target=battle.enemies[0];if(target){const drain=Math.round(c.atk*(.8+.1*(skillLevel-1)));target.hp-=drain;const before=p.hp;p.hp=Math.min(p.max,p.hp+drain);if(p.hp>before)healed.push({id:p.id,amount:p.hp-before});elementalNotes.push("LIFE DRAIN");}}

  let skillTarget=null;
  if(c.id==="seraphina"){
    const multiplier=2.05+.22*(skillLevel-1);
    const targets=[...battle.enemies];
    targets.forEach(target=>{
      const damage=calculateElementalDamage(characterStat(c,state.levels[id]||1,"atk")*multiplier,c.element,target.element);
      target.hp-=damage;
      target.stunTurns=Math.max(target.stunTurns||0,1);
      skillDamage+=damage;
      if(!skillTarget)skillTarget=target;
      updateBossPhase(target);
    });
    battle.party.forEach(member=>{member.gauge=Math.min(100,member.gauge+18+2*(skillLevel-1));});
    elementalNotes.push("全体攻撃","行動速度UP","STUN");
  }else if(c.role==="ヒーラー"){
    battle.party.forEach(x=>{
      const before=x.hp;
      x.hp=Math.min(x.max,x.hp+Math.round(x.max*(.32+.025*(skillLevel-1))));
      if(x.hp>before)healed.push({id:x.id,amount:x.hp-before});
      if(x.poison){x.poison=null;cleansed.push(x.id);}
    });
  }else if(c.role==="タンク"){
    const before=p.hp;
    p.hp=Math.min(p.max,p.hp+Math.round(p.max*(.25+.02*(skillLevel-1))));
    if(p.hp>before)healed.push({id:p.id,amount:p.hp-before});
    battle.party.forEach(x=>{
      if(x.id===id)return;
      const old=x.hp;
      x.hp=Math.min(x.max,x.hp+Math.round(x.max*(.08+.01*(skillLevel-1))));
      if(x.hp>old)healed.push({id:x.id,amount:x.hp-old});
    });
    battle.partyDefenseTurns=2;
    battle.partyDefenseRate=Math.max(.48,.65-.025*(skillLevel-1));
  }else if(c.role==="サポーター"){
    battle.party.forEach(x=>x.gauge=Math.min(100,x.gauge+20));
    battle.partyDefenseTurns=Math.max(battle.partyDefenseTurns,2);
    battle.partyDefenseRate=Math.min(battle.partyDefenseRate||1,Math.max(.6,.78-.025*(skillLevel-1)));
  }else if(battle.enemies[0]){
    skillTarget=battle.enemies[0];
    skillDamage=calculateElementalDamage(characterStat(c,state.levels[id]||1,"atk")*(2.8+.35*(skillLevel-1)),c.element,skillTarget.element);
    skillTarget.hp-=skillDamage;
    updateBossPhase(skillTarget);
  }
  $("#battle-message").textContent=`${c.name}の「${c.skill}」！`;
  if(skillTarget&&skillTarget.hp<=0)battleEnemyDefeat(skillTarget.instance);
  battle.enemies=battle.enemies.filter(e=>e.hp>0);
  if(!battle.enemies.length){
    battle.wave++;
    if(battle.wave>=3){winBattle();return;}
    nextWave();
  }else{
    renderBattle();
  }
  const skillTargetRemains=Boolean(skillTarget&&battle.enemies.includes(skillTarget));
  const skillLabel=c.skill+(elementalNotes.length?" · "+elementalNotes.join(" / "):"");
  battleBanner(skillLabel,c.role==="タンク"?"boss":"skill");
  if(skillDamage>0&&skillTargetRemains)battleProjectile(id,"skill",skillTarget.instance);
  else if(skillDamage>0)battleBanner("ENEMY DOWN","skill");
  else {const field=$(".battle-field"),figure=$(`[data-battle-figure="${id}"]`);if(field&&figure){const aura=document.createElement("span");aura.className=`battle-aura element-${c.element}`;aura.setAttribute("aria-hidden","true");figure.appendChild(aura);setTimeout(()=>aura.remove(),850);}}
  battlePulse($(`[data-skill="${id}"]`),"is-skill");battlePulse($(`[data-battle-figure="${id}"]`),"is-skill");
  healed.forEach(item=>{
    const unit=$(`[data-skill="${item.id}"]`);
    if(unit)battleFloat(unit,"+ "+item.amount,"healing");const figure=$(`[data-battle-figure="${item.id}"]`);if(figure)battleFloat(figure,"+ "+item.amount,"healing");
  });
  cleansed.forEach(id=>{
    const unit=$(`[data-skill="${id}"]`);
    if(unit)battleFloat(unit,"CLEANSE","healing");
    const figure=$(`[data-battle-figure="${id}"]`);
    if(figure)battleFloat(figure,"CLEANSE","healing");
  });
  if(skillDamage>0&&skillTargetRemains){
    const enemy=$('[data-enemy-instance="'+skillTarget.instance+'"] .enemy-visual');
    if(enemy){battlePulse(enemy,"is-hit");battleFloat(enemy,"-"+skillDamage,"critical");if(getElementMultiplier(c.element,skillTarget.element)>1)battleFloat(enemy,"WEAKNESS!","critical");}
  }
    battle.skillResolving=false;
    battleTickBusy=false;
  },640);
}
function startAuto(){stopAuto();if(auto)autoTimer=setInterval(attack,120);}
function stopAuto(){if(autoTimer)clearInterval(autoTimer);autoTimer=null;battleTickBusy=false;}
function finishBattle(message,result=""){
  stopAuto();
  if(!battle)return;
  battle.finished=true;
  $("#battle-message").textContent=message;
  $("#enemy-line").innerHTML="";
  $("#battle-party").innerHTML="";
  $("#speed-toggle").disabled=true;
  $("#auto-toggle").disabled=true;
  $("#retreat-button").textContent="冒険へ戻る";
}
function battleResultDialog(result){
  if(result==="victory"){
    showDialog(`<div class="battle-result battle-result-victory"><div class="result-emblem">✦</div><div class="eyebrow">QUEST COMPLETE</div><h2>クエストクリア</h2><p>仲間たちの力で、星降る草原を踏破した。</p><div class="result-rewards"><div><span>✧</span><b>100</b><small>星晶石</small></div><div><span>🪙</span><b>300</b><small>ゴールド</small></div><div><span>📘</span><b>2</b><small>経験の書</small></div><div><span>✦</span><b>1</b><small>スキル素材</small></div>${[...new Set(battle.rewardElements)].map(element=>`<div><span>${ELEMENT_INFO[element].symbol}</span><b>1</b><small>${element}結晶</small></div>`).join("")}<div><span>⚒</span><b>6</b><small>装備素材</small></div><div><span>✦</span><b>50</b><small>EXP</small></div></div><p class="result-note">冒険の記録を保存しました。</p></div>`);
  }else{
    showDialog(`<div class="battle-result battle-result-defeat"><div class="result-emblem">◇</div><div class="eyebrow">RETREAT</div><h2>一度、態勢を立て直そう</h2><p>仲間たちは力を使い果たした。育成や編成を見直して、再び挑戦しよう。</p><div class="result-rewards result-no-reward"><div><span>♡</span><b>RETRY</b><small>再挑戦できます</small></div></div></div>`);
  }
}
function showDefeatPose(){
  $("#battle-allies .battle-figure").forEach((figure,index)=>{
    figure.classList.add("is-defeated-result");
    figure.style.setProperty("--defeat-delay",`${index*75}ms`);
  });
}
function winBattle(){
  finishBattle("勝利！星の光が仲間を包み込む。","victory");
  showVictoryPose();
  state.wins++;state.gems+=100;state.resources=grantQuestRewards(state.resources,[...new Set(battle.rewardElements)]);state.exp+=50;state.rank=Math.min(MAX_PLAYER_LEVEL,1+Math.floor(state.exp/200));state.resources.rankMaterials+=6;state.cleared=true;persist();
  setTimeout(()=>battleResultDialog("victory"),650);
}
function loseBattle(){
  finishBattle("仲間たちは力尽きてしまった……","defeat");
  showDefeatPose();
  setTimeout(()=>battleResultDialog("defeat"),350);
}
$("#start-battle").addEventListener("click",()=>{if(state.party.length!==5){showDialog("<h2>編成を確認してください</h2><p>バトルには5人の仲間が必要です。</p>");return;}createBattle();});
$("#speed-toggle").addEventListener("click",()=>{battleSpeed=battleSpeed===1?2:1;$("#speed-toggle").textContent=`倍速：${battleSpeed.toFixed(1)}x`;});
$("#auto-toggle").addEventListener("click",()=>{auto=!auto;$("#auto-toggle").textContent=`AUTO：${auto?"ON":"OFF"}`;if(auto)startAuto();else stopAuto();});
$("#retreat-button").addEventListener("click",()=>{
  stopAuto();
  battle=null;
  $("#speed-toggle").disabled=false;
  $("#auto-toggle").disabled=false;
  $("#retreat-button").textContent="撤退";
  navigate("adventure");
});
$("#battle-party").addEventListener("click",e=>{const b=e.target.closest("[data-skill]");if(b)useSkill(b.dataset.skill);});
function stopSummonReveal(revealAll=false){
  summonRevealTimers.forEach(timer=>clearTimeout(timer));
  summonRevealTimers=[];
  summonAnimationToken++;
  if(revealAll)$("#gacha-result").querySelectorAll(".pull-result").forEach(card=>card.classList.remove("is-concealed"));
  $("#single-pull").disabled=false;$("#ten-pull").disabled=false;
  const skip=$("#skip-gacha-reveal");if(skip)skip.remove();
}
function doSummon(count){
  const cost=count===10?TEN_GACHA_COST:GACHA_COST;
  if(state.gems<cost){showDialog(`<h2>星晶石が足りません</h2><p>${count===10?"10回召喚":"1回召喚"}には星晶石 ${cost.toLocaleString("ja-JP")}個が必要です。</p>`);return;}
  stopSummonReveal(false);
  const pulls=rollSummonBatch(CHARACTERS,count);
  const results=pulls.map(pull=>{
    const c=pull.character;
    const isNew=!state.owned.includes(c.id);
    if(isNew){
      state.owned.push(c.id);state.levels[c.id]=1;state.characterStars[c.id]=c.rarity;
      state.characterRanks[c.id]={rank:1,equipped:0};state.characterShards[c.id]=0;
    }else state.characterShards[c.id]=(state.characterShards[c.id]||0)+getDuplicateShardReward(pull.rarity);
    state.gachaPoints=Math.min(GACHA_PITY,(state.gachaPoints||0)+1);
    state.gachaHistory.unshift({characterId:c.id,rarity:pull.rarity,isPickup:pull.isPickup,timestamp:Date.now()});
    return {...pull,isNew,shards:isNew?0:getDuplicateShardReward(pull.rarity)};
  });
  state.gachaHistory=state.gachaHistory.slice(0,50);
  state.summons+=count;state.gems-=cost;
  persist();renderCharacters();renderGachaHistory();
  $("#gacha-result").innerHTML=`<div class="gacha-results-head"><div><span class="eyebrow">SUMMON RESULTS</span><b>${count}回召喚の結果</b></div><button type="button" class="secondary-button" id="skip-gacha-reveal">演出をスキップ</button></div><div class="gacha-result-grid">${results.map(({character:c,rarity,isPickup,isNew,shards},index)=>`<article class="pull-result pull-rarity-${rarity} is-concealed" data-pull-index="${index}"><div class="pull-card-back"><span>✦</span><small>FANTASY CHRONICLES</small></div><div class="pull-card-front"><span class="pull-rarity-label">★${rarity}</span>${isPickup?'<span class="pull-pickup-label">PICK UP</span>':""}${portrait(c)}<b>${c.name}</b><small>${isNew?"NEW":`メモリー +${shards}`}</small></div></article>`).join("")}</div>`;
  $("#single-pull").disabled=true;$("#ten-pull").disabled=true;
  const token=++summonAnimationToken;
  $("#skip-gacha-reveal").addEventListener("click",()=>stopSummonReveal(true));
  const cards=[...$("#gacha-result").querySelectorAll(".pull-result")];
  cards.forEach((card,index)=>{
    const timer=setTimeout(()=>{
      if(token!==summonAnimationToken)return;
      card.classList.remove("is-concealed");
      if(index===cards.length-1){
        summonRevealTimers=[];$("#single-pull").disabled=false;$("#ten-pull").disabled=false;
        const skip=$("#skip-gacha-reveal");if(skip)skip.remove();
      }
    },260+index*260);
    summonRevealTimers.push(timer);
  });
  $("#gacha-result").scrollIntoView({behavior:"smooth",block:"nearest"});
}

function exchangeGachaPoints(){
  if(state.gachaPoints<GACHA_PITY){showDialog("<h2>交換ポイントが足りません</h2><p>召喚ポイント200Ptで交換できます。</p>");return;}
  const c=character(GACHA_FEATURED_ID);
  if(!c)return;
  showDialog(`<div class="eyebrow">STARLIGHT EXCHANGE</div><h2>ピックアップ交換</h2><p>召喚ポイント200Ptを消費して、ピックアップ中の「${c.name}」を仲間にできます。</p><div class="exchange-list"><button class="secondary-button" id="confirm-exchange">${c.name} · ★★★ と交換する</button></div>`);
  $("#confirm-exchange").addEventListener("click",()=>{
    state.gachaPoints-=GACHA_PITY;
    const isNew=!state.owned.includes(c.id);
    if(isNew){state.owned.push(c.id);state.levels[c.id]=1;state.characterStars[c.id]=c.rarity;state.characterRanks[c.id]={rank:1,equipped:0};state.characterShards[c.id]=0;}
    else state.characterShards[c.id]=(state.characterShards[c.id]||0)+getDuplicateShardReward(c.rarity);
    persist();renderCharacters();$("#result-dialog").close();
    $("#gacha-result").innerHTML=`<div class="pull-result">${portrait(c)}<b>${c.name}</b><small>${isNew?"NEW":"メモリー +"+getDuplicateShardReward(c.rarity)}</small></div>`;
  });
}
$("#single-pull").addEventListener("click",()=>doSummon(1));
$("#ten-pull").addEventListener("click",()=>doSummon(10));
$("#exchange-points").addEventListener("click",exchangeGachaPoints);
$("#gacha-featured-visual").innerHTML=portrait(character(GACHA_FEATURED_ID),"gacha-featured-portrait");

$("#export-save").addEventListener("click",()=>exportGame(state));
$("#import-save").addEventListener("click",()=>$("#import-file").click());
$("#import-file").addEventListener("change",async e=>{
  const file=e.target.files?.[0];if(!file)return;
  try{state=await importGame(file);persist();renderHome();renderCharacters();showDialog("<h2>復元しました</h2><p>バックアップデータを読み込みました。</p>");}
  catch(err){showDialog(`<h2>復元できません</h2><p>${err.message}</p>`);}
  e.target.value="";
});
$("#settings-button").addEventListener("click",()=>showDialog("<div class='eyebrow'>SETTINGS</div><h2>ゲーム設定</h2><p>セーブデータはこの端末のブラウザ内に保存されます。ギルド画面からバックアップ・復元ができます。</p>"));
renderStatus();renderHome();renderCharacters();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
