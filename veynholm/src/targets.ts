import type * as T from "three";
import type { Text } from "./content.ts";
/**
 * Aimable things in the 3D scene. Geometry code registers objects here;
 * the touch/aim layer picks the one nearest the centre dot and sends its
 * action through the same runAction() path as the "Look around" panel.
 *
 * An object target offers the first of its `actions` that the rules
 * currently allow. When several are allowed, tapping opens a short list.
 * Actions starting with "look:" only show a descriptive line; they never
 * change saved state.
 */
export type Target = {
  id: string;
  name: Text;
  place: string;
  inside: boolean;
  pos: [number, number, number];
  reach?: number;
  obj?: T.Object3D;
};
/** Fixed action table for authored objects. Keys are target ids. */
export const objectActions: Record<string, string[]> = {
  "gate:board": ["read:list", "look:board"],
  "gate:hand": ["invite", "look:hand"],
  "route:hand": ["look:hand"],
  "inn:board": ["read:list", "look:board"],
  "mortuary:curtain": ["stay", "alone", "look:curtain"],
  "mortuary:slate": ["look:slate"],
  "mortuary:tally": ["turn", "look:tally"],
  "mortuary:basin": ["look:basin"],
  "mill:mark": ["look:mark"],
  "mill:stone": ["search", "count", "seal", "pocket", "look:stone"],
  "hall:shelf": [
    "read:burial",
    "read:wage",
    "read:family",
    "read:rota",
    "read:receipt",
    "read:repair",
    "read:doors",
    "read:inventory",
    "read:books",
    "read:oath",
    "look:shelf",
  ],
  "hall:counter": [
    "direct",
    "source",
    "deliver",
    "accuse",
    "withdraw",
    "correct",
    "copy",
    "errand",
    "repay",
    "entrusted",
    "repairTrust",
    "orenH",
    "orenB",
    "feesP",
    "feesQ",
    "endP",
    "endQ",
    "endS",
    "witnessCopy",
    "look:counter",
  ],
  "cemetery:graves": ["read:burial", "look:graves"],
  // Small pleasures: the same actions as the panel, on the things themselves.
  "market:bench": ["sit", "stand", "room", "look:bench"],
  "market:tub": ["beat", "pole", "look:tub"],
  "inn:stones": ["stones", "look:stones"],
  "room:window": ["trace", "look:window"],
};
export const registry: Target[] = [];
export function register(t: Target) {
  const i = registry.findIndex((r) => r.id === t.id && r.place === t.place);
  if (i >= 0) registry.splice(i, 1);
  registry.push(t);
}
export function unregisterInside() {
  for (let i = registry.length - 1; i >= 0; i--)
    if (registry[i].inside) registry.splice(i, 1);
}
/** Plain description lines for "look:" actions. They never change saved state. */
export const looks: Record<string, Text> = {
  bench:
    "Worn smooth where people wait out the rain.|Отполирована теми, кто пережидает дождь.|Kulunud siledaks seal, kus inimesed vihma ootavad.",
  tub: "Rain drums into it from the awning.|Сюда барабанит дождь с навеса.|Varjualuselt trummeldab vihm sinna sisse.",
  stones:
    "A grid scratched into the board, black and white stones.|На доске процарапана сетка, чёрные и белые камешки.|Lauale kraabitud ruudustik, mustad ja valged kivid.",
  window:
    "Breath and warmth have misted the glass.|Стекло запотело от дыхания и тепла.|Hingus ja soojus on klaasi uduseks teinud.",
  hand: "A small hand painted on the wall, finger pointing along the street.|Маленькая нарисованная на стене рука указывает вдоль улицы.|Seinale maalitud väike käsi osutab mööda tänavat.",
  curtain:
    "A heavy linen curtain. It keeps the cold room out of sight.|Тяжёлая льняная занавесь. За ней не видно холодной комнаты.|Raske linane eesriie. See varjab külma ruumi.",
  slate:
    "A chalk slate with today’s names. Some are rubbed out and written again.|Грифельная доска с сегодняшними именами. Некоторые стёрты и написаны заново.|Kriiditahvel tänaste nimedega. Mõned on kustutatud ja uuesti kirjutatud.",
  tally:
    "A small lead tag on a cord. Something is scratched on the back.|Небольшая свинцовая бирка на шнурке. На обороте что-то нацарапано.|Väike pliimärk nööri otsas. Tagaküljele on midagi kraabitud.",
  basin:
    "A tin basin and a folded cloth. The water is cold.|Жестяной таз и сложенная ткань. Вода холодная.|Plekist kauss ja kokkuvolditud riie. Vesi on külm.",
  mark: "A mark cut into the wheel housing, split down the middle.|Знак, вырезанный на кожухе колеса, расколот посередине.|Rattakorpusesse lõigatud märk on keskelt lõhki.",
  stone:
    "One stone by the sluice sits loose in its bed.|Один камень у шлюза неплотно сидит в своём гнезде.|Üks kivi lüüsi ääres istub oma pesas lõdvalt.",
  shelf:
    "The public shelf. Anyone may ask to read what lies here.|Общая полка. Любой может попросить прочесть то, что здесь лежит.|Avalik riiul. Igaüks võib paluda siin olevat lugeda.",
  counter:
    "The hall counter, worn pale where elbows rest.|Стойка в ратуше, вытертая добела там, где опираются локтями.|Raekoja lett, kulunud heledaks seal, kus küünarnukid toetuvad.",
  graves:
    "Two family graves side by side, the grass cut short.|Две семейные могилы рядом, трава коротко подстрижена.|Kaks perekonnahauda kõrvuti, rohi lühikeseks niidetud.",
  board:
    "A notice board with the estates list pinned to it.|Доска объявлений с приколотым списком наследств.|Teadetetahvel, millele on kinnitatud pärandite nimekiri.",
};
