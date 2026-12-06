import {
  DEFAULT_DAILY_CAP_USD,
  HOURLY_CAP_USD,
  SPEECH_CAP_USD,
  utcDay,
} from "./access.mjs";
// One Durable Object owns this SQLite database for the payer across every player.
export class HostedLedger {
  constructor(
    sql,
    transaction,
    now = Date.now,
    cap = () => DEFAULT_DAILY_CAP_USD,
  ) {
    this.sql = sql;
    this.transaction = transaction;
    this.now = now;
    this.cap = cap;
    sql.exec(
      "CREATE TABLE IF NOT EXISTS clock (id INTEGER PRIMARY KEY, elapsed INTEGER, last INTEGER)",
    );
    sql.exec("INSERT OR IGNORE INTO clock VALUES(1,0,0)");
    sql.exec(
      "CREATE TABLE IF NOT EXISTS calls (id TEXT PRIMARY KEY, active INTEGER, kind TEXT, model TEXT, upper REAL, actual REAL, units INTEGER, status TEXT, diagnostic TEXT, day INTEGER)",
    );
    // Ledgers created before the daily cap lack the UTC day column.
    try {
      sql.exec("ALTER TABLE calls ADD COLUMN day INTEGER");
    } catch {
      /* already present */
    }
    sql.exec("CREATE INDEX IF NOT EXISTS calls_active ON calls(active)");
    sql.exec("CREATE INDEX IF NOT EXISTS calls_day ON calls(day)");
    sql.exec(
      "CREATE TABLE IF NOT EXISTS rate (player TEXT PRIMARY KEY, minute INTEGER, n INTEGER)",
    );
  }
  first(query, ...params) {
    return [...this.sql.exec(query, ...params)][0];
  }
  tick() {
    const now = this.now();
    this.sql.exec(
      "UPDATE clock SET elapsed=elapsed+CASE WHEN last=0 THEN 0 ELSE min(20000,max(0,?-last)) END,last=? WHERE id=1",
      now,
      now,
    );
  }
  touch() {
    this.transaction(() => this.tick());
  }
  /** Actual or reserved spend in the rolling active hour. */
  total() {
    return this.first(
      "SELECT coalesce(sum(coalesce(actual,upper)),0) AS total FROM calls WHERE active>(SELECT elapsed-3600000 FROM clock WHERE id=1)",
    ).total;
  }
  /** Actual or reserved spend since midnight UTC. */
  today() {
    return this.first(
      "SELECT coalesce(sum(coalesce(actual,upper)),0) AS total FROM calls WHERE day=?",
      utcDay(this.now()),
    ).total;
  }
  usage() {
    return {
      reserved: this.total(),
      hourlyCap: HOURLY_CAP_USD,
      speechCap: SPEECH_CAP_USD,
      daily: this.today(),
      dailyCap: this.cap(),
    };
  }
  admit(player) {
    return this.transaction(() => {
      const minute = Math.floor(this.now() / 60000);
      this.sql.exec("DELETE FROM rate WHERE minute < ?", minute);
      this.sql.exec(
        "INSERT INTO rate VALUES(?,?,1) ON CONFLICT(player) DO UPDATE SET n=n+1",
        player,
        minute,
      );
      return this.first("SELECT n FROM rate WHERE player=?", player).n <= 24;
    });
  }
  reserve(id, kind, upper, model) {
    return this.transaction(() => {
      this.tick();
      const committed = this.total() + upper;
      if (
        !Number.isFinite(upper) ||
        upper <= 0 ||
        committed >= HOURLY_CAP_USD ||
        (kind === "speech" && committed > SPEECH_CAP_USD)
      )
        return null;
      // The daily cap allows a reservation that reaches it exactly, never one that crosses it.
      if (this.today() + upper > this.cap() + 1e-12) return null;
      this.sql.exec(
        "INSERT OR IGNORE INTO calls(id,active,kind,model,upper,status,day) SELECT ?,elapsed,?,?,?,'reserved',? FROM clock WHERE id=1",
        id,
        kind,
        model,
        upper,
        utcDay(this.now()),
      );
      return this.first("SELECT changes() AS n").n === 1 ? { id } : null;
    });
  }
  finish(row, actual, units, status) {
    this.sql.exec(
      "UPDATE calls SET actual=?,units=?,status=?,diagnostic=? WHERE id=?",
      Number.isFinite(actual) && actual >= 0 ? actual : null,
      units,
      status,
      row.diagnostic ? JSON.stringify(row.diagnostic) : null,
      row.id,
    );
  }
}
