export const MAX_PLAYER_LEVEL=403;
export const MAX_CHARACTER_RANK=43;
export const MAX_CHARACTER_STARS=6;
export const EQUIPMENT_SLOTS=6;
export const GACHA_COST=150;
export const TEN_GACHA_COST=1500;
export const GACHA_PITY=200;
export const GACHA_FEATURED_ID="seraphina";
export const GACHA_FEATURED_RATE=0.007;
export const GACHA_RATES=Object.freeze({3:0.03,2:0.18,1:0.79});
export const DUPLICATE_SHARDS=Object.freeze({1:5,2:10,3:50});
export const STAR_UPGRADE_COSTS=Object.freeze({1:20,2:30,3:50,4:80,5:120});
export function rollRarity(random=Math.random,guaranteeTwoStar=false){
  const roll=Math.min(0.999999999,Math.max(0,Number(random())||0));
  if(roll<GACHA_RATES[3])return 3;
  if(guaranteeTwoStar)return 2;
  if(roll<GACHA_RATES[3]+GACHA_RATES[2])return 2;
  return 1;
}
export function chooseCharacter(pool,random=Math.random,featuredId=GACHA_FEATURED_ID){
  if(!Array.isArray(pool)||pool.length===0)throw new Error("召喚対象のキャラクターがいません。");
  const featured=pool.find(c=>c.id===featuredId);
  const others=pool.filter(c=>c.id!==featuredId);
  if(featured&&others.length){
    const roll=Math.max(0,Math.min(.999999999,Number(random())||0));
    return roll<GACHA_FEATURED_RATE/GACHA_RATES[3]?featured:others[Math.min(others.length-1,Math.floor(((roll-GACHA_FEATURED_RATE/GACHA_RATES[3])/(1-GACHA_FEATURED_RATE/GACHA_RATES[3]))*others.length))];
  }
  const index=Math.min(pool.length-1,Math.floor(Math.max(0,Math.min(.999999999,Number(random())||0))*pool.length));
  return pool[index];
}
export function getDuplicateShardReward(rarity){return DUPLICATE_SHARDS[Math.max(1,Math.min(3,Math.floor(Number(rarity)||1)))];}
export function getStarUpgradeCost(stars){return STAR_UPGRADE_COSTS[stars]??null;}
export function getRankEquipmentCost(rank){return Math.max(1,Math.floor(Number(rank)||1));}
export function equipRankPiece(progress,materials){
  const current={rank:Math.max(1,Math.min(MAX_CHARACTER_RANK,Math.floor(Number(progress?.rank)||1))),equipped:Math.max(0,Math.min(EQUIPMENT_SLOTS-1,Math.floor(Number(progress?.equipped)||0)))};
  const cost=getRankEquipmentCost(current.rank);
  const available=Math.max(0,Math.floor(Number(materials)||0));
  if(current.rank>=MAX_CHARACTER_RANK||available<cost)return null;
  current.equipped++;
  if(current.equipped>=EQUIPMENT_SLOTS){current.rank++;current.equipped=0;}
  return {progress:current,materials:available-cost,cost};
}
export function normalizeProgression(saved={},characters=[]){
  const ids=characters.map(c=>c.id);
  const stars={};const ranks={};const shards={};
  for(const c of characters){
    stars[c.id]=Math.max(1,Math.min(MAX_CHARACTER_STARS,Math.floor(Number(saved.characterStars?.[c.id])||c.rarity||1)));
    const rank=saved.characterRanks?.[c.id]||{};
    ranks[c.id]={rank:Math.max(1,Math.min(MAX_CHARACTER_RANK,Math.floor(Number(rank.rank)||1))),equipped:Math.max(0,Math.min(EQUIPMENT_SLOTS-1,Math.floor(Number(rank.equipped)||0)))};
    shards[c.id]=Math.max(0,Math.floor(Number(saved.characterShards?.[c.id])||0));
  }
  return {
    rank:Math.max(1,Math.min(MAX_PLAYER_LEVEL,Math.floor(Number(saved.rank)||1))),
    exp:Math.max(0,Math.floor(Number(saved.exp)||0)),
    gachaPoints:Math.max(0,Math.min(GACHA_PITY,Math.floor(Number(saved.gachaPoints)||0))),
    characterStars:stars,characterRanks:ranks,characterShards:shards
  };
}

export function rollSummonBatch(pool,count,random=Math.random){
  if(count!==1&&count!==10)throw new RangeError("召喚回数は1回または10回を指定してください。");
  if(!Array.isArray(pool)||pool.length===0)throw new Error("召喚対象のキャラクターがいません。");
  return Array.from({length:count},(_,index)=>{
    const rarity=rollRarity(random,count===10&&index===9);
    const tierPool=pool.filter(character=>character.rarity===rarity);
    const character=chooseCharacter(tierPool,random,GACHA_FEATURED_ID);
    return {character,rarity,isPickup:character.id===GACHA_FEATURED_ID};
  });
}
