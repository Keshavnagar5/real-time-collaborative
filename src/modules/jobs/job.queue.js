import { Queue } from "bullmq";
import redisClient from "../../config/redis.js";

export const jobQueue = new Queue("code-jobs", {
  connection: redisClient.options
});
