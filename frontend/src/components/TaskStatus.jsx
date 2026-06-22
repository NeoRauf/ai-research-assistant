import { useEffect, useState } from "react";
import { getResearchTask } from "../api/researchApi";
import ReportViewer from "./ReportViewer";

function TaskStatus({ taskId }) {
  const [taskData, setTaskData] = useState(null);
  const [isChecking, setIsChecking] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const status = taskData?.status;

  const isFinished =
    status === "completed" ||
    status === "done" ||
    status === "failed" ||
    status === "error";

  const isSuccessful = status === "completed" || status === "done";
  const isFailed = status === "failed" || status === "error";

  async function fetchTaskStatus() {
    if (!taskId) {
      setErrorMessage("Task ID is missing.");
      return null;
    }

    try {
      setIsChecking(true);
      setErrorMessage("");

      const data = await getResearchTask(taskId);

      console.log("Task status:", data);
      setTaskData(data);

      return data;
    } catch (error) {
  console.error(error);
  setErrorMessage(error.message || "Could not get task status.");
  return null;
} finally {
      setIsChecking(false);
    }
  }

  useEffect(() => {
    if (!taskId) return;

    let intervalId;

    async function startPolling() {
      const firstData = await fetchTaskStatus();

      const firstStatus = firstData?.status;

      const alreadyFinished =
        firstStatus === "completed" ||
        firstStatus === "done" ||
        firstStatus === "failed" ||
        firstStatus === "error";

      if (alreadyFinished) {
        console.log("Polling stopped. Final status:", firstStatus);
        return;
      }

      intervalId = setInterval(async () => {
        const data = await fetchTaskStatus();
        const currentStatus = data?.status;

        const finished =
          currentStatus === "completed" ||
          currentStatus === "done" ||
          currentStatus === "failed" ||
          currentStatus === "error";

        if (finished) {
          clearInterval(intervalId);
          console.log("Polling stopped. Final status:", currentStatus);
        }
      }, 3000);
    }

    startPolling();

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [taskId]);

  return (
    <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <h2 className="text-lg font-semibold text-blue-300">
        Research Status
      </h2>

      <div className="mt-4 rounded-xl bg-slate-950 p-4">
        <p className="text-sm text-slate-300">
          Task ID:
          <span className="ml-2 font-mono text-blue-300">{taskId}</span>
        </p>

        <p className="mt-2 text-sm text-slate-300">
          Status:
          <span
            className={`ml-2 font-mono ${
              isSuccessful
                ? "text-green-300"
                : isFailed
                ? "text-red-300"
                : "text-yellow-300"
            }`}
          >
            {status || "checking..."}
          </span>
        </p>

        {taskData?.topic && (
          <p className="mt-2 text-sm text-slate-300">
            Topic:
            <span className="ml-2 text-slate-100">{taskData.topic}</span>
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={fetchTaskStatus}
        disabled={isChecking}
        className="mt-4 w-full rounded-xl bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-600 disabled:cursor-not-allowed disabled:bg-slate-800"
      >
        {isChecking ? "Checking..." : "Check Now"}
      </button>

      {!isFinished && !errorMessage && (
        <div className="mt-3 rounded-lg bg-yellow-950 px-4 py-2 text-sm text-yellow-300">
          Research is running. Auto-checking every 3 seconds...
        </div>
      )}

      {isSuccessful && (
        <div className="mt-3 rounded-lg bg-green-950 px-4 py-2 text-sm text-green-300">
          Research completed successfully.
        </div>
      )}

      {isFailed && (
        <div className="mt-3 rounded-lg bg-red-950 px-4 py-2 text-sm text-red-300">
          Research failed. Check backend logs for details.
        </div>
      )}

      {errorMessage && (
        <p className="mt-3 rounded-lg bg-red-950 px-4 py-2 text-sm text-red-300">
          {errorMessage}
        </p>
      )}

      {isSuccessful && <ReportViewer taskData={taskData} />}
    </div>
  );
}

export default TaskStatus;