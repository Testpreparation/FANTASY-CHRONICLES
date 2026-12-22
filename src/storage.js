import { CHARACTERS } from "./data.js";
const KEY = "fantasy-chronicles-save-v1";
const initialState = () => ({
  version:1, gems:1500, rank:1, exp:0, wins:0, summons:0, cleared:false,
  owned:["luna","kael","sylph","mira","noct"],
  party:["luna","kael","sylph","mira","noct"],
  levels:{luna:1,kael:1,sylph:1,mira:1,noct:1}
});
export function loadGame(){
  try {
    const raw=localStorage.getItem(KEY);
    if(!raw) return initialState();
    const saved=JSON.parse(raw);
    if(saved.version!==1) return initialState();
    return {...initialState(),...saved};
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
  return {...initialState(),...parsed};
}
