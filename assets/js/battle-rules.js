export const ELEMENTS=Object.freeze(["火","風","土","雷","水","光","闇"]);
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
export function selectEnemyTargets(enemyId,standingIndexes,turn,bossSkill=false){
  if(!Array.isArray(standingIndexes)||standingIndexes.length===0)return [];
  const offset=Math.floor(Math.max(0,turn)/2)%standingIndexes.length;
  const rotated=standingIndexes.slice(offset).concat(standingIndexes.slice(0,offset));
  if(enemyId==="slime")return rotated.slice(0,1);
  if(enemyId==="guardian"&&bossSkill)return [...standingIndexes];
  return rotated.slice(0,2);
}
export function tickPoison(unit){
  if(!unit||unit.hp<=0||!unit.poison?.turns)return {hp:unit?.hp??0,poison:null,damage:0};
  const damage=Math.min(unit.hp,Math.max(0,Math.floor(Number(unit.poison.damage)||0)));
  const turns=Math.max(0,Math.floor(Number(unit.poison.turns)||0)-1);
  return {hp:Math.max(0,unit.hp-damage),poison:turns>0?{...unit.poison,turns}:null,damage};
}
