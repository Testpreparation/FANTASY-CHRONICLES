import test from "node:test";
import assert from "node:assert/strict";
import {CHARACTERS,ENEMIES} from "../assets/js/data.js";
import { normalizeResources, getLevelUpCost, spendLevelUpResources, getSkillUpgradeCost, spendSkillUpgradeResources, grantQuestRewards } from "../assets/js/economy.js";
import {
  getElementMultiplier,
  getAdvantageElement,
  ELEMENTS,
  ELEMENT_INFO,
  calculateElementalDamage,
  calculateIncomingDamage,
  selectEnemyTargets,
  tickPoison,
  tickBurn,
  getBossPhase,
  getEnemyAttackPattern
} from "../assets/js/battle-rules.js";

test("elemental triangle gives 25% advantage and 20% disadvantage",()=>{
  assert.equal(getElementMultiplier("火","風"),1.25);
  assert.equal(getElementMultiplier("風","土"),1.25);
  assert.equal(getElementMultiplier("土","雷"),1.25);
  assert.equal(getElementMultiplier("雷","水"),1.25);
  assert.equal(getElementMultiplier("水","火"),1.25);
  assert.equal(getElementMultiplier("風","火"),.8);
  assert.equal(getElementMultiplier("土","風"),.8);
  assert.equal(getElementMultiplier("雷","土"),.8);
  assert.equal(getElementMultiplier("水","雷"),.8);
  assert.equal(getElementMultiplier("火","火"),1);
});
test("the game defines seven distinct elements",()=>{
  assert.deepEqual(ELEMENTS,["火","風","土","雷","水","光","闇"]);
  assert.equal(new Set(ELEMENTS).size,7);
  assert.deepEqual(ELEMENTS.map(element=>ELEMENT_INFO[element].name),ELEMENTS);
  assert.ok(ELEMENTS.every(element=>ELEMENT_INFO[element].symbol&&ELEMENT_INFO[element].tone));
  assert.ok(CHARACTERS.every(c=>ELEMENTS.includes(c.element)));
  assert.ok(ENEMIES.every(e=>ELEMENTS.includes(e.element)));
});
test("light and dark counter one another",()=>{
  assert.equal(getElementMultiplier("光","闇"),1.25);
  assert.equal(getElementMultiplier("闇","光"),1.25);
  assert.equal(getAdvantageElement("闇"),"光");
  assert.equal(getAdvantageElement("光"),"闇");
});
test("elemental damage rounds and never falls below one",()=>{
  assert.equal(calculateElementalDamage(100,"火","風"),125);
  assert.equal(calculateElementalDamage(100,"風","火"),80);
  assert.equal(calculateElementalDamage(0,"火","風"),1);
});
test("defense and party guard reduce incoming damage",()=>{
  assert.equal(calculateIncomingDamage(100,100,1,1),88);
  assert.equal(calculateIncomingDamage(100,100,1,.65),57);
  assert.equal(calculateIncomingDamage(100,100,1.65,1),153);
  assert.equal(calculateIncomingDamage(10,999,1,.65),1);
});
test("slime singles out one target and wolf attacks two",()=>{
  const party=[0,1,2,3,4];
  assert.deepEqual(selectEnemyTargets("slime",party,0),[0]);
  assert.deepEqual(selectEnemyTargets("wolf",party,1),[0,1]);
  assert.deepEqual(selectEnemyTargets("wolf",party,3),[1,2]);
  assert.deepEqual(selectEnemyTargets("wolf",[],3),[]);
});
test("guardian earthquake targets all living party members",()=>{
  assert.deepEqual(selectEnemyTargets("guardian",[0,2,4],1,true),[0,2,4]);
  assert.deepEqual(selectEnemyTargets("guardian",[0,2,4],3,false),[2,4]);
});
test("poison ticks for two turns then expires",()=>{
  const first=tickPoison({hp:1000,poison:{turns:2,damage:40}});
  assert.deepEqual(first,{hp:960,poison:{turns:1,damage:40},damage:40});
  assert.deepEqual(tickPoison({hp:first.hp,poison:first.poison}),{hp:920,poison:null,damage:40});
});
test("poison does not damage defeated units and clamps at zero",()=>{
  assert.deepEqual(tickPoison({hp:0,poison:{turns:2,damage:40}}),{hp:0,poison:null,damage:0});
  assert.deepEqual(tickPoison({hp:12,poison:{turns:2,damage:40}}),{hp:0,poison:{turns:1,damage:40},damage:12});
  assert.deepEqual(tickPoison({hp:100}),{hp:100,poison:null,damage:0});
});
test("all character and enemy identifiers are unique",()=>{
  assert.equal(new Set(CHARACTERS.map(c=>c.id)).size,CHARACTERS.length);
  assert.equal(new Set(ENEMIES.map(e=>e.id)).size,ENEMIES.length);
  assert.ok(CHARACTERS.every(c=>c.id&&c.name&&c.element&&c.role));
  assert.ok(ENEMIES.every(e=>e.id&&e.name&&e.element&&e.hp>0&&e.atk>0));
});
test("starter party remains five unique, defined characters",()=>{
  const starter=["luna","kael","sylph","mira","noct"];
  assert.equal(starter.length,5);
  assert.equal(new Set(starter).size,5);
  assert.ok(starter.every(id=>CHARACTERS.some(c=>c.id===id)));
});
test("each encounter survives more than two full opening-party attacks",()=>{
  const party=["luna","kael","sylph","mira","noct"].map(id=>CHARACTERS.find(c=>c.id===id));
  for(const enemy of ENEMIES){
    const openingDamage=party.reduce((sum,c)=>sum+Math.round((c.atk+8)*getElementMultiplier(c.element,enemy.element)),0);
    assert.ok(enemy.hp>openingDamage*2,enemy.name+" should not be defeated in only two turns");
  }
});

test("summon currency is not consumed by character level-up",()=>{
  const resources=normalizeResources();
  const next=spendLevelUpResources(resources,"光",1);
  assert.ok(next);
  assert.equal(next.gold,2250);
  assert.equal(next.expBooks,9);
  assert.equal(next.elementCrystals["光"],2);
  assert.equal(resources.gold,2500);
  assert.equal(getLevelUpCost(2).gold,500);
});
test("level-up requires gold, an experience book and matching element crystal",()=>{
  assert.equal(spendLevelUpResources({gold:249,expBooks:10,elementCrystals:{火:3}},"火",1),null);
  assert.equal(spendLevelUpResources({gold:250,expBooks:0,elementCrystals:{火:3}},"火",1),null);
  assert.equal(spendLevelUpResources({gold:250,expBooks:1,elementCrystals:{火:0}},"火",1),null);
});
test("quest rewards grant separate currencies and the matching elemental crystal",()=>{
  const reward=grantQuestRewards(normalizeResources({gold:0,expBooks:0,skillMaterials:0,elementCrystals:{水:0,風:0,闇:0}}),["水","風","闇"]);
  assert.equal(reward.gold,300);
  assert.equal(reward.expBooks,2);
  assert.equal(reward.skillMaterials,1);
  assert.equal(reward.elementCrystals.闇,1);
  assert.equal(reward.elementCrystals.水,1);
  assert.equal(reward.elementCrystals.風,1);
  assert.equal(reward.elementCrystals.火,3);
});
test("old saves without resource inventory receive safe defaults",()=>{
  const old=normalizeResources(undefined);
  assert.equal(old.gold,2500);
  assert.equal(old.expBooks,10);
  assert.equal(old.elementCrystals.雷,3);
});

test("seven starting heroes have unique elemental ultimate descriptions",()=>{
  const byElement=Object.fromEntries(CHARACTERS.map(c=>[c.element,c]));
  assert.equal(Object.keys(byElement).length,7);
  for(const element of ELEMENTS)assert.ok(byElement[element],"missing "+element+" representative");
  assert.match(byElement["火"].skillText,/炎上|継続ダメージ/);
  assert.match(byElement["風"].skillText,/TP/);
  assert.match(byElement["土"].skillText,/防御/);
  assert.match(byElement["雷"].skillText,/雷撃|行動/);
  assert.match(byElement["水"].skillText,/毒|TP/);
  assert.match(byElement["光"].skillText,/回復/);
  assert.match(byElement["闇"].skillText,/吸収/);
});

test("burn deals damage for its remaining turns and then expires",()=>{
  const first=tickBurn({hp:100,burn:{turns:2,damage:25}});
  assert.deepEqual(first,{hp:75,burn:{turns:1,damage:25},damage:25});
  assert.deepEqual(tickBurn({hp:first.hp,burn:first.burn}),{hp:50,burn:null,damage:25});
  assert.deepEqual(tickBurn({hp:10,burn:{turns:3,damage:25}}),{hp:0,burn:{turns:2,damage:25},damage:10});
  assert.deepEqual(tickBurn({hp:0,burn:{turns:2,damage:25}}),{hp:0,burn:null,damage:0});
});

test("skill upgrades spend gold and skill materials without touching summon currency",()=>{
  const resources=normalizeResources({gold:5000,skillMaterials:10});
  const next=spendSkillUpgradeResources(resources,1);
  assert.deepEqual(getSkillUpgradeCost(1),{gold:500,skillMaterials:2});
  assert.equal(next.gold,4500);
  assert.equal(next.skillMaterials,8);
  assert.equal(resources.gold,5000);
  assert.equal(spendSkillUpgradeResources({gold:499,skillMaterials:10},1),null);
  assert.equal(spendSkillUpgradeResources({gold:500,skillMaterials:1},1),null);
  assert.deepEqual(getSkillUpgradeCost(4),{gold:2000,skillMaterials:8});
});

test("enemy attack patterns differ by species and boss phase",()=>{
  assert.deepEqual(getEnemyAttackPattern("slime",0),{name:"POISON SPIT",multiplier:.88,targetMode:"single",poison:true,bossSkill:false,interval:2600,phase:1});
  assert.equal(getEnemyAttackPattern("wolf",0).targetMode,"pair");
  assert.equal(getBossPhase(501,1000),1);
  assert.equal(getBossPhase(500,1000),2);
  const phaseOne=getEnemyAttackPattern("guardian",2,.8);
  assert.equal(phaseOne.name,"STARFALL");
  assert.equal(phaseOne.targetMode,"all");
  const phaseTwo=getEnemyAttackPattern("guardian",1,.4);
  assert.equal(phaseTwo.name,"ASTRAL CATACLYSM");
  assert.equal(phaseTwo.multiplier,1.8);
  assert.equal(phaseTwo.interval,2100);
  assert.equal(phaseTwo.targetMode,"all");
  assert.equal(getEnemyAttackPattern("guardian",0,.4).name,"RIFT SLASH");
});

import {MAX_PLAYER_LEVEL,MAX_CHARACTER_RANK,MAX_CHARACTER_STARS,EQUIPMENT_SLOTS,GACHA_COST,TEN_GACHA_COST,GACHA_PITY,GACHA_RATES,rollRarity,getDuplicateShardReward,getStarUpgradeCost,equipRankPiece,normalizeProgression} from "../assets/js/progression.js";
test("Priconne-inspired summon and progression constants are explicit",()=>{
  assert.equal(GACHA_COST,150);assert.equal(TEN_GACHA_COST,1500);assert.equal(GACHA_PITY,200);
  assert.deepEqual(GACHA_RATES,{3:.03,2:.18,1:.79});
  assert.equal(MAX_CHARACTER_STARS,6);assert.equal(MAX_CHARACTER_RANK,43);assert.equal(MAX_PLAYER_LEVEL,403);assert.equal(EQUIPMENT_SLOTS,6);
});
test("ten-pull final slot guarantees at least two stars",()=>{
  assert.equal(rollRarity(()=>0.02,true),3);
  assert.equal(rollRarity(()=>0.03,true),2);
  assert.equal(rollRarity(()=>0.999,true),2);
  assert.equal(rollRarity(()=>0.999,false),1);
});
test("duplicate characters become rarity-scaled memory shards",()=>{
  assert.equal(getDuplicateShardReward(1),5);assert.equal(getDuplicateShardReward(2),10);assert.equal(getDuplicateShardReward(3),50);
  assert.equal(getStarUpgradeCost(3),50);assert.equal(getStarUpgradeCost(5),120);assert.equal(getStarUpgradeCost(6),null);
});
test("character rank advances after six equipped slots and preserves material balance",()=>{
  let p={rank:1,equipped:0},materials=6;
  for(let i=0;i<6;i++){const next=equipRankPiece(p,materials);assert.ok(next);p=next.progress;materials=next.materials;}
  assert.deepEqual(p,{rank:2,equipped:0});assert.equal(materials,0);
  assert.equal(equipRankPiece(p,0),null);
});
test("old version-one saves receive compatible six-star, rank and pity defaults",()=>{
  const old=normalizeProgression({rank:12,exp:2200},CHARACTERS);
  assert.equal(old.rank,12);assert.equal(old.gachaPoints,0);
  assert.equal(old.characterStars.luna,3);assert.deepEqual(old.characterRanks.luna,{rank:1,equipped:0});
  assert.equal(old.characterShards.luna,0);
});

import {GACHA_FEATURED_ID,GACHA_FEATURED_RATE,MAX_CHARACTER_STARS,chooseCharacter} from "../assets/js/progression.js";
test("pickup summon rate and 200-point exchange target are explicit",()=>{
  assert.equal(GACHA_FEATURED_ID,"seraphina");assert.equal(GACHA_FEATURED_RATE,.007);
  const pool=[{id:"luna"},{id:"kael"}];
  assert.equal(chooseCharacter(pool,()=>0.22).id,"luna");
  assert.equal(chooseCharacter(pool,()=>0.24).id,"kael");
});

import {rollSummonBatch} from "../assets/js/progression.js";
test("single summon returns one defined character with its rarity",()=>{
  const result=rollSummonBatch(CHARACTERS,1,()=>0.01);
  assert.equal(result.length,1);assert.equal(result[0].rarity,3);
  assert.ok(CHARACTERS.some(c=>c.id===result[0].character.id));
});
test("ten summon guarantees the tenth result is at least two stars",()=>{
  const values=Array.from({length:20},()=>.5);
  let cursor=0;const result=rollSummonBatch(CHARACTERS,10,()=>values[cursor++]);
  assert.equal(result.length,10);
  assert.ok(result[9].rarity>=2);
  assert.ok(result.slice(0,9).every(x=>x.rarity===1));
});
test("summon batch rejects unsupported counts and missing pools",()=>{
  assert.throws(()=>rollSummonBatch(CHARACTERS,5),RangeError);
  assert.throws(()=>rollSummonBatch([],1),/召喚対象/);
});

test("Seraphina is the featured three-star lightning attacker and six-star growth is the cap",()=>{
  const c=CHARACTERS.find(character=>character.id==="seraphina");
  assert.ok(c);assert.equal(c.rarity,3);assert.equal(c.element,"雷");assert.equal(c.role,"アタッカー");
  assert.equal(MAX_CHARACTER_STARS,6);assert.equal(GACHA_FEATURED_ID,"seraphina");
  assert.ok(c.skill&&c.skillText);
});
