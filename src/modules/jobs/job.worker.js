import { Worker } from "bullmq";
import redisClient from "../../config/redis.js";
import { updateJob } from "./job.model.js";

new Worker(
  "code-jobs",
  async (job) => {
    try {
      // simulate processing
      await new Promise((r) => setTimeout(r, 3000));

      await updateJob(job.id, "completed", "Execution successful");
    } catch (err) {
      await updateJob(job.id, "failed", err.message);
      throw err;
    }
  },
  {
    connection: redisClient.options
  }
);
