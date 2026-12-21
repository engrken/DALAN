import {handleSchedule} from "@vercel/schedules";
import {runPruneExpiredRecords} from "../lib/prune-expired.js";

export const POST = handleSchedule(async metadata => {
  const result = await runPruneExpiredRecords();
  console.info("RoxasGo scheduled retention cleanup completed", {
    scheduleName: metadata.name,
    executionId: metadata.executionId,
    scheduledAt: metadata.scheduledAt,
    ...result
  });
});
