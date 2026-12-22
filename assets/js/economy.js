export const ELEMENT_MATERIALS=Object.freeze(["火","風","土","雷","水","光","闇"]);
export const RESOURCE_DEFAULTS=Object.freeze({gold:2500,expBooks:10,skillMaterials:5,rankMaterials:6,elementCrystals:Object.freeze({火:3,風:3,土:3,雷:3,水:3,光:3,闇:3})});
const amount=value=>Math.max(0,Math.floor(Number(value)||0));
export function normalizeResources(input={}){
  const source=input&&typeof input==="object"?input:{};
  const shards=source.elementCrystals&&typeof source.elementCrystals==="object"?source.elementCrystals:{};
  return {gold:amount(source.gold??RESOURCE_DEFAULTS.gold),expBooks:amount(source.expBooks??RESOURCE_DEFAULTS.expBooks),skillMaterials:amount(source.skillMaterials??RESOURCE_DEFAULTS.skillMaterials),rankMaterials:amount(source.rankMaterials??RESOURCE_DEFAULTS.rankMaterials),elementCrystals:Object.fromEntries(ELEMENT_MATERIALS.map(element=>[element,amount(shards[element]??RESOURCE_DEFAULTS.elementCrystals[element])]))};
}
export function getLevelUpCost(level=1){
  const safeLevel=Math.max(1,amount(level));
  return {gold:250*safeLevel,expBooks:1,elementCrystals:1};
}
export function spendLevelUpResources(resources,element,level=1){
  const current=normalizeResources(resources);
  if(!ELEMENT_MATERIALS.includes(element))return null;
  const cost=getLevelUpCost(level);
  if(current.gold<cost.gold||current.expBooks<cost.expBooks||current.elementCrystals[element]<cost.elementCrystals)return null;
  current.gold-=cost.gold;current.expBooks-=cost.expBooks;current.elementCrystals[element]-=cost.elementCrystals;
  return current;
}
export function grantQuestRewards(resources,element){
  const next=normalizeResources(resources);
  next.gold+=300;next.expBooks+=2;next.skillMaterials+=1;
  const drops=Array.isArray(element)?element:[element];
  for(const item of new Set(drops))if(ELEMENT_MATERIALS.includes(item))next.elementCrystals[item]+=1;
  return next;
}

export function getSkillUpgradeCost(skillLevel=1){
  const level=Math.max(1,amount(skillLevel));
  return {gold:500*level,skillMaterials:2*level};
}
export function spendSkillUpgradeResources(resources,skillLevel=1){
  const current=normalizeResources(resources);
  const cost=getSkillUpgradeCost(skillLevel);
  if(current.gold<cost.gold||current.skillMaterials<cost.skillMaterials)return null;
  current.gold-=cost.gold;
  current.skillMaterials-=cost.skillMaterials;
  return current;
}
