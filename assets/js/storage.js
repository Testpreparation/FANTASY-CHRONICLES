import { CHARACTERS } from "./data.js";
import { normalizeResources } from "./economy.js";
import { MAX_PLAYER_LEVEL, MAX_CHARACTER_RANK, MAX_CHARACTER_STARS, normalizeProgression } from "./progression.js";
const KEY = "fantasy-chronicles-save-v1";
const initialState = () => ({
  version:2,gems:1500,rank:1,exp:0,wins:0,summons:0,cleared:false,gachaPoints:0,gachaHistory:[],
  resources:normalizeResources(),
  owned:["luna","kael","sylph","mira","noct"],
  party:["luna","kael","sylph","mira","noct"],
  levels:{luna:1,kael:1,sylph:1,mira:1,noct:1},
  skillLevels:Object.fromEntries(CHARACTERS.map(c=>[c.id,1])),
  characterStars:Object.fromEntries(CHARACTERS.map(c=>[c.id,c.rarity])),
  characterRanks:Object.fromEntries(CHARACTERS.map(c=>[c.id,{rank:1,equipped:0}])),
  characterShards:Object.fromEntries(CHARACTERS.map(c=>[c.id,0]))
});
function normalizeSave(saved){
  const defaults=initialState();
  const merged={...defaults,...saved};
  const progression=normalizeProgression(merged,CHARACTERS);
  merged.version=2;merged.gachaHistory=Array.isArray(saved.gachaHistory)?saved.gachaHistory.filter(entry=>entry&&CHARACTERS.some(c=>c.id===entry.characterId)&&[1,2,3].includes(Number(entry.rarity))).slice(0,50):[];merged.rank=progression.rank;merged.exp=progression.exp;merged.gachaPoints=progression.gachaPoints;
  merged.characterStars=progression.characterStars;merged.characterRanks=progression.characterRanks;merged.characterShards=progression.characterShards;
  merged.gems=Math.max(0,Math.floor(Number(merged.gems)||0));
  merged.wins=Math.max(0,Math.floor(Number(merged.wins)||0));
  merged.summons=Math.max(0,Math.floor(Number(merged.summons)||0));
  merged.levels=Object.fromEntries(CHARACTERS.map(c=>[c.id,Math.max(1,Math.min(MAX_PLAYER_LEVEL,Math.floor(Number(saved.levels?.[c.id])||1)))]));
  merged.skillLevels=Object.fromEntries(CHARACTERS.map(c=>[c.id,Math.min(5,Math.max(1,Math.floor(Number(saved.skillLevels?.[c.id])||1)))]));
  merged.resources=normalizeResources(saved.resources);
  return merged;
}
function validateSave(saved){
  if(!saved||![1,2].includes(saved.version)||!Array.isArray(saved.owned)||!Array.isArray(saved.party))throw new Error("このバックアップファイルには対応していません。");
  const validIds=new Set(CHARACTERS.map(c=>c.id));
  if(!saved.owned.every(id=>validIds.has(id))||!saved.party.every(id=>validIds.has(id)))throw new Error("キャラクターデータが正しくありません。");
  if(saved.party.length!==5||new Set(saved.party).size!==5||!saved.party.every(id=>saved.owned.includes(id)))throw new Error("パーティー編成が正しくありません。");
}
export function loadGame(){
  try{
    const raw=localStorage.getItem(KEY);
    if(!raw)return initialState();
    const saved=JSON.parse(raw);validateSave(saved);
    return normalizeSave(saved);
  }catch{return initialState();}
}
export function saveGame(state){localStorage.setItem(KEY,JSON.stringify({...state,version:2}));}
export function exportGame(state){
  const blob=new Blob([JSON.stringify({...state,version:2},null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");
  a.href=url;a.download="fantasy-chronicles-save.json";a.click();URL.revokeObjectURL(url);
}
export async function importGame(file){
  const parsed=JSON.parse(await file.text());validateSave(parsed);return normalizeSave(parsed);
}
