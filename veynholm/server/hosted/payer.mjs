import { callProvider } from "../providers.mjs";
import { mayPay, paidPlayers } from "./access.mjs";
const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};
const answer = (value, status = 200) =>
  Response.json(value, { status, headers });
const recognized =
  /^(provider [0-9]{3}|invalid decision|invalid line|invalid speech|unknown rates|invalid content type|unreviewed model rate|unreviewed speech rate|catalogue unavailable|illegal topic|illegal act|The operation was aborted due to timeout)$/;

/**
 * Handles one gateway request inside the Payer Durable Object.
 * Kept free of Cloudflare imports so fixture tests can drive it.
 */
export async function serve(
  req,
  { env, ledger, approved, call = callProvider },
) {
  const op = new URL(req.url).pathname.slice(1);
  const player = req.headers.get("X-Player") || "";
  const configured = !!env.OPENROUTER_API_KEY;
  const signedIn = /^[a-f0-9]{64}$/.test(player);
  const paidPlayer = signedIn && mayPay(env, player);
  if (op === "status" && req.method === "GET")
    return answer({
      configured,
      live: configured && paidPlayer,
      signedIn,
      // The hashed id is what the owner copies into PAID_PLAYERS.
      playerId: signedIn ? player : "",
      paidPlayer,
      allowList: paidPlayers(env) !== null,
      ...(signedIn ? ledger.usage() : { reserved: 0 }),
      source: "hosted",
    });
  if (!signedIn) return answer({ status: "sign in" }, 401);
  if (
    req.method !== "POST" ||
    !["decision", "dialogue", "speech", "active"].includes(op)
  )
    return answer({ status: "operation" }, 404);
  // Unlisted players get the authored game: no ledger row, no provider request.
  if (!paidPlayer)
    return answer({ status: "authored game", source: "local" }, 403);
  if (!configured)
    return answer({ status: "awaiting owner configuration" }, 503);
  if (!ledger.admit(player)) return answer({ status: "rate limited" }, 429);
  try {
    if (op === "active") {
      ledger.touch();
      return answer({});
    }
    const input = await req.json();
    const result = await call(op, input, {
      ledger,
      key: env.OPENROUTER_API_KEY,
      approved,
    });
    return result.audio
      ? new Response(result.audio, {
          headers: { ...headers, "Content-Type": "audio/mpeg" },
        })
      : answer({ ...result, source: "provider" });
  } catch (err) {
    const limited = err.message === "budget or repeated request";
    return answer(
      {
        status: limited ? "budget or repeated request" : op + " unavailable",
        reason: recognized.test(err.message)
          ? err.message
          : "request unavailable",
        source: "local",
      },
      limited ? 429 : 503,
    );
  }
}
