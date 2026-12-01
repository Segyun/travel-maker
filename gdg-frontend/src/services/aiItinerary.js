import { ApiError } from "./apiClient";
import {
  createGenerationJob,
  getGenerationJob,
  getGenerationJobs,
  getItineraryDetail,
} from "./travelApi";

function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }

    const timer = window.setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);

    const onAbort = () => {
      window.clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    };

    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

export async function pollGenerationJobUntilComplete(
  tripId,
  jobId,
  { onStatusChange, signal, intervalMs = 2000, timeoutMs = 190000 } = {},
) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    if (signal?.aborted) {
      throw new DOMException("Aborted", "AbortError");
    }

    const jobStatus = await getGenerationJob(tripId, jobId, { signal });
    onStatusChange?.(jobStatus);

    if (jobStatus.status === "COMPLETED") {
      if (!jobStatus.itinerary_id) {
        throw new Error("생성된 일정 ID를 찾지 못했습니다.");
      }
      return getItineraryDetail(tripId, jobStatus.itinerary_id);
    }

    if (jobStatus.status === "FAILED") {
      throw new ApiError(jobStatus.error_message || "AI 일정 생성에 실패했습니다.", {
        status: 500,
        code: jobStatus.error_code ?? "GENERATION_FAILED",
      });
    }

    await delay(intervalMs, signal);
  }

  throw new Error("AI 일정 생성 대기 시간이 초과되었습니다. 다시 시도해 주세요.");
}

export async function startAndPollItineraryGeneration(
  tripId,
  payload,
  { onStatusChange, signal, intervalMs = 2000, timeoutMs = 190000 } = {},
) {
  let jobId = null;

  try {
    const created = await createGenerationJob(tripId, payload);
    jobId = created.job_id;
    onStatusChange?.({
      job_id: created.job_id,
      status: created.status ?? "PENDING",
      progress_percent: 0,
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 409) {
      const jobs = await getGenerationJobs(tripId);
      const activeJob = (jobs ?? []).find(
        (job) => job.status === "PENDING" || job.status === "RUNNING",
      );
      if (!activeJob) {
        throw error;
      }
      jobId = activeJob.job_id;
      onStatusChange?.(activeJob);
    } else {
      throw error;
    }
  }

  return pollGenerationJobUntilComplete(tripId, jobId, {
    onStatusChange,
    signal,
    intervalMs,
    timeoutMs,
  });
}
