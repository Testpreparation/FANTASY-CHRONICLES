import { CHARACTERS } from "./data.js";
import { normalizeResources } from "./economy.js";
const KEY = "fantasy-chronicles-save-v1";
const initialState = () => ({
  version:1, gems:1500, rank:1, exp:0, wins:0, summons:0, cleared:false,
  resources:normalizeResources(),
  owned:["luna","kael","sylph","mira","noct"],
  party:["luna","kael","sylph","mira","noct"],
  levels:{luna:1,kael:1,sylph:1,mira:1,noct:1},
  skillLevels:Object.fromEntries(CHARACTERS.map(c=>[c.id,1]))
});
export function loadGame(){
  try {
    const raw=localStorage.getItem(KEY);
    if(!raw) return initialState();
    const saved=JSON.parse(raw);
    if(saved.version!==1 || !Array.isArray(saved.owned) || !Array.isArray(saved.party)) return initialState();
    const validIds=new Set(CHARACTERS.map(c=>c.id));
    if(!saved.owned.every(id=>validIds.has(id)) || !saved.party.every(id=>validIds.has(id))) return initialState();
    if(saved.party.length!==5 || new Set(saved.party).size!==5) return initialState();
    const merged={...initialState(),...saved};
    merged.gems=Math.max(0,Math.floor(Number(merged.gems)||0));
    merged.rank=Math.max(1,Math.floor(Number(merged.rank)||1));
    merged.exp=Math.max(0,Math.floor(Number(merged.exp)||0));
    merged.wins=Math.max(0,Math.floor(Number(merged.wins)||0));
    merged.summons=Math.max(0,Math.floor(Number(merged.summons)||0));
    merged.levels={...initialState().levels,...(saved.levels||{})};
    merged.skillLevels=Object.fromEntries(CHARACTERS.map(c=>[c.id,Math.min(5,Math.max(1,Math.floor(Number(saved.skillLevels?.[c.id])||1)))]));
    merged.resources=normalizeResources(saved.resources);
    return merged;
  } catch { return initialState(); }
}
export function saveGame(state){ localStorage.setItem(KEY,JSON.stringify(state)); }
export function exportGame(state){
  const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob); const a=document.createElement("a");
  a.href=url;a.download="fantasy-chronicles-save.json";a.click();URL.revokeObjectURL(url);
}
export async function importGame(file){
  const parsed=JSON.parse(await file.text());
  if(parsed.version!==1||!Array.isArray(parsed.owned)||!Array.isArray(parsed.party)) throw new Error("このバックアップファイルには対応していません。");
  const validIds=new Set(CHARACTERS.map(c=>c.id));
  if(!parsed.owned.every(id=>validIds.has(id))||!parsed.party.every(id=>validIds.has(id))) throw new Error("キャラクターデータが正しくありません。");
  if(parsed.party.length!==5||new Set(parsed.party).size!==5||!parsed.party.every(id=>parsed.owned.includes(id))) throw new Error("パーティー編成が正しくありません。");
  const merged={...initialState(),...parsed};
  merged.gems=Math.max(0,Math.floor(Number(merged.gems)||0));
  merged.rank=Math.max(1,Math.floor(Number(merged.rank)||1));
  merged.exp=Math.max(0,Math.floor(Number(merged.exp)||0));
  merged.wins=Math.max(0,Math.floor(Number(merged.wins)||0));
  merged.summons=Math.max(0,Math.floor(Number(merged.summons)||0));
  merged.levels={...initialState().levels,...(parsed.levels||{})};
  merged.skillLevels=Object.fromEntries(CHARACTERS.map(c=>[c.id,Math.min(5,Math.max(1,Math.floor(Number(parsed.skillLevels?.[c.id])||1)))]));
  merged.resources=normalizeResources(parsed.resources);
  return merged;
}
