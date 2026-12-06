import type { Text } from "./content.ts";
/**
 * One sheet per resident (index = cast id). All Text values use "en|ru|et".
 * Case facts point at existing record ids and never contain solutions.
 */
export type Reveal = {
  /** Stable id, unique per resident, e.g. "p4.winters". */
  id: string;
  /** What the resident may say. */
  text: Text;
  /** Optional record id this fact points at (see src/internal/records.ts). */
  record?: string;
  /** Minimum trust (0 = stranger, 1 = met twice, 2 = trusted). */
  trust?: number;
  /** Only said with nobody else in earshot. */
  private?: boolean;
  /** Not said while any of these residents can hear. */
  notWith?: number[];
  /** Only said once this game fact exists. */
  after?: string;
};
export type Sheet = {
  /** How they speak. Used for writers and as the model's style note. */
  style: Text;
  /** Answer about their work. */
  work: Text;
  /** Two people they know: [cast id, line]. */
  knows: [[number, Text], [number, Text]];
  /** One place: [place id, line]. */
  place: [string, Text];
  /** Weather and hour small talk. */
  rain: Text;
  dry: Text;
  wind: Text;
  evening: Text;
  /** One thing they will not discuss, and the better time or person. */
  refuse: { topic: Text; line: Text };
  /** Lines for the second and the third (or later) meeting. */
  again: [Text, Text];
  /** Something they do that serves no case. */
  habit: Text;
  /** Facts they may reveal, each with its condition. */
  facts: Reveal[];
  /** Short passing lines for the street (rotated, never repeated in a visit). */
  passing: Text[];
};
export const sheets: Sheet[] = [];
