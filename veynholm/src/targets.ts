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
  "gate:board": ["read:list"],
  "gate:hand": ["invite", "look:hand"],
  "route:hand": ["look:hand"],
  "inn:board": ["read:list"],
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
