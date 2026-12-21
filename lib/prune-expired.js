import {getDb} from "./db.js";
import {pruneExpiredRecords} from "./prune-expired-core.mjs";

export {pruneExpiredRecords};

export async function runPruneExpiredRecords() {
  const db = getDb();
  return pruneExpiredRecords(sql => db.query(sql));
}
