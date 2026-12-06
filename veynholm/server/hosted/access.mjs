// Owner settings for who may make paid calls and how much one day may cost.
export const HOURLY_CAP_USD = 0.18;
export const SPEECH_CAP_USD = 0.14;
export const DEFAULT_DAILY_CAP_USD = 1;
const playerId = /^[a-f0-9]{64}$/;

/**
 * PAID_PLAYERS is a comma-separated list of hashed player ids.
 * Returns null when the setting is unset or blank: everyone signed in may pay, as before.
 * A non-blank setting without one valid id returns an empty set, so nobody pays.
 */
export function paidPlayers(env) {
  const raw = typeof env?.PAID_PLAYERS === "string" ? env.PAID_PLAYERS : "";
  if (!raw.trim()) return null;
  return new Set(
    raw
      .split(/[\s,]+/)
      .map((x) => x.trim().toLowerCase())
      .filter((x) => playerId.test(x)),
  );
}
export function mayPay(env, player) {
  if (!playerId.test(player || "")) return false;
  const list = paidPlayers(env);
  return list === null || list.has(player);
}
/** DAILY_CAP_USD in US dollars. Blank, invalid or negative values mean $1.00. */
export function dailyCap(env) {
  const raw = env?.DAILY_CAP_USD;
  if (raw === undefined || raw === null || String(raw).trim() === "")
    return DEFAULT_DAILY_CAP_USD;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : DEFAULT_DAILY_CAP_USD;
}
/** UTC calendar day number. The daily cap resets at midnight UTC. */
export const utcDay = (ms) => Math.floor(ms / 86400000);
