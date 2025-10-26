import { Worker } from "node:worker_threads";
import os from "os";
import path from "path";

const performCalculations = async () => {
  const workerPath = path.resolve(import.meta.dirname, "worker.js");

  const CPUcount = os.cpus().length;

  const workers = [...Array(CPUcount)].map((_, i) => {
    return new Promise((resolve, reject) => {
      const worker = new Worker(workerPath, { workerData: 10 + i });

      worker.on("message", (data) => resolve({ status: "resolved", data }));
      worker.on("error", (data) => reject({ status: "error", data: null }));
    });
  });

  const finalResults = await Promise.all(workers);
  console.log(finalResults);
};

await performCalculations();
