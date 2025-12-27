import { v4 as uuidv4 } from "uuid";
import { jobQueue } from "./job.queue.js";
import { createJob, getJob } from "./job.model.js";

export const submitJob = async (req, res) => {
  const jobId = uuidv4();

  await createJob(jobId);

  await jobQueue.add(
    "execute",
    { payload: req.body },
    {
      jobId,               // idempotency
      attempts: 3,         // retry logic
      backoff: 2000
    }
  );

  res.status(202).json({ jobId });
};

export const getJobStatus = async (req, res) => {
  const job = await getJob(req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });

  res.json(job);
};
