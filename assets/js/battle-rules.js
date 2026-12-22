export const ELEMENTS=Object.freeze(["火","風","土","雷","水","光","闇"]);
export const ELEMENT_INFO=Object.freeze({
  火:Object.freeze({symbol:"🔥",name:"火",tone:"fire"}),
  風:Object.freeze({symbol:"🌿",name:"風",tone:"wind"}),
  土:Object.freeze({symbol:"⛰",name:"土",tone:"earth"}),
  雷:Object.freeze({symbol:"⚡",name:"雷",tone:"thunder"}),
  水:Object.freeze({symbol:"💧",name:"水",tone:"water"}),
  光:Object.freeze({symbol:"☀",name:"光",tone:"light"}),
  闇:Object.freeze({symbol:"🌙",name:"闇",tone:"dark"})
});
// Five-element cycle: 火 → 風 → 土 → 雷 → 水 → 火. 光 and 闇 counter each other.
const ELEMENT_ADVANTAGE=Object.freeze({火:"風",風:"土",土:"雷",雷:"水",水:"火",光:"闇",闇:"光"});
export function getElementMultiplier(attackerElement,defenderElement){
  if(!attackerElement||!defenderElement)return 1;
  if(ELEMENT_ADVANTAGE[attackerElement]===defenderElement)return 1.25;
  if(ELEMENT_ADVANTAGE[defenderElement]===attackerElement)return .8;
  return 1;
}
export function getAdvantageElement(defenderElement){
  return Object.keys(ELEMENT_ADVANTAGE).find(element=>ELEMENT_ADVANTAGE[element]===defenderElement)||"";
}
export function calculateElementalDamage(baseDamage,attackerElement,defenderElement){
  const base=Math.max(0,Number(baseDamage)||0);
  return Math.max(1,Math.round(base*getElementMultiplier(attackerElement,defenderElement)));
}
export function calculateIncomingDamage(enemyAttack,characterDefense,enemyMultiplier=1,partyDefenseRate=1){
  const attack=Math.max(0,Number(enemyAttack)||0)*Math.max(0,Number(enemyMultiplier)||0);
  const defense=Math.max(0,Number(characterDefense)||0)*.12;
  const guard=Math.min(1,Math.max(.1,Number(partyDefenseRate)||1));
  return Math.max(1,Math.round(Math.max(1,attack-defense)*guard));
}
export function getBossPhase(hp,maxHp){
  const ratio=maxHp>0?Math.max(0,hp)/maxHp:1;
  return ratio<=.5?2:1;
}
export function getEnemyAttackPattern(enemyId,turn=0,hpRatio=1){
  if(enemyId==="slime")return {name:"POISON SPIT",multiplier:.88,targetMode:"single",poison:true,bossSkill:false,interval:2600,phase:1};
  if(enemyId==="wolf")return {name:"PACK POUNCE",multiplier:.8,targetMode:"pair",poison:false,bossSkill:false,interval:2200,phase:1};
  const phase=hpRatio<=.5?2:1;
  const bossSkill=phase===2?turn%2===1:turn%3===2;
  return {name:phase===2?(bossSkill?"ASTRAL CATACLYSM":"RIFT SLASH"):(bossSkill?"STARFALL":"RUIN SLASH"),multiplier:phase===2?(bossSkill?1.8:1.3):(bossSkill?1.55:1.15),targetMode:bossSkill?"all":"pair",poison:false,bossSkill,interval:phase===2?2100:3100,phase};
}
export function selectEnemyTargets(enemyId,standingIndexes,turn,bossSkill=false){
  if(!Array.isArray(standingIndexes)||standingIndexes.length===0)return [];
  const offset=Math.floor(Math.max(0,turn)/2)%standingIndexes.length;
  const rotated=standingIndexes.slice(offset).concat(standingIndexes.slice(0,offset));
  if(enemyId==="slime")return rotated.slice(0,1);
  if(enemyId==="guardian"&&bossSkill)return [...standingIndexes];
  return rotated.slice(0,2);
}
export function tickBurn(enemy){
  if(!enemy||enemy.hp<=0||!enemy.burn?.turns)return {hp:enemy?.hp??0,burn:null,damage:0};
  const damage=Math.min(enemy.hp,Math.max(0,Math.floor(Number(enemy.burn.damage)||0)));
  const turns=Math.max(0,Math.floor(Number(enemy.burn.turns)||0)-1);
  return {hp:Math.max(0,enemy.hp-damage),burn:turns>0?{...enemy.burn,turns}:null,damage};
}
export function tickPoison(unit){
  if(!unit||unit.hp<=0||!unit.poison?.turns)return {hp:unit?.hp??0,poison:null,damage:0};
  const damage=Math.min(unit.hp,Math.max(0,Math.floor(Number(unit.poison.damage)||0)));
  const turns=Math.max(0,Math.floor(Number(unit.poison.turns)||0)-1);
  return {hp:Math.max(0,unit.hp-damage),poison:turns>0?{...unit.poison,turns}:null,damage};
}
