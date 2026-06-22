import { useEffect, useState } from "react";
import { getResearchTask, getResearchTasks } from "../api/researchApi";
import ReportViewer from "./ReportViewer";

function ResearchHistory({ refreshKey }) {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingReportId, setLoadingReportId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  async function fetchTasks() {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const data = await getResearchTasks();

      console.log("Research history:", data);

      if (Array.isArray(data)) {
        setTasks(data);
      } else if (Array.isArray(data.tasks)) {
        setTasks(data.tasks);
      } else {
        setTasks([]);
      }
    } catch (error) {
  console.error(error);
  setErrorMessage(error.message || "Could not load research history.");
} finally {
      setIsLoading(false);
    }
  }

  async function handleViewReport(taskId) {
    if (selectedTask?.id === taskId) {
      setSelectedTask(null);
      return;
    }

    try {
      setLoadingReportId(taskId);
      setErrorMessage("");

      const data = await getResearchTask(taskId);

      console.log("Selected task:", data);
      setSelectedTask(data);
    } catch (error) {
  console.error(error);
  setErrorMessage(error.message || "Could not load selected report.");
} finally {
      setLoadingReportId(null);
    }
  }

  function getStatusClass(status) {
    if (status === "completed" || status === "done") {
      return "bg-green-950 text-green-300 border-green-800";
    }

    if (status === "failed" || status === "error") {
      return "bg-red-950 text-red-300 border-red-800";
    }

    return "bg-yellow-950 text-yellow-300 border-yellow-800";
  }

  function isCompleted(task) {
    return task.status === "completed" || task.status === "done";
  }

  useEffect(() => {
    fetchTasks();
  }, [refreshKey]);

  return (
    <section className="mt-8 w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-blue-300">
          Research History
        </h2>

        <button
          type="button"
          onClick={fetchTasks}
          disabled={isLoading}
          className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-600 disabled:cursor-not-allowed disabled:bg-slate-800"
        >
          {isLoading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {errorMessage && (
        <p className="mt-4 rounded-lg bg-red-950 px-4 py-2 text-sm text-red-300">
          {errorMessage}
        </p>
      )}

      {!isLoading && tasks.length === 0 && !errorMessage && (
        <p className="mt-4 text-sm text-slate-400">
          No research tasks yet.
        </p>
      )}

      <div className="mt-5 space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="rounded-xl border border-slate-800 bg-slate-950 p-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">
                  ID:
                  <span className="ml-2 font-mono text-blue-300">
                    {task.id}
                  </span>
                </p>

                <p className="mt-2 font-medium text-slate-100">
                  {task.topic}
                </p>
              </div>

              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusClass(
                  task.status
                )}`}
              >
                {task.status}
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleViewReport(task.id)}
              disabled={!isCompleted(task) || loadingReportId === task.id}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700"
            >
              {loadingReportId === task.id
                ? "Loading report..."
                : selectedTask?.id === task.id
                ? "Hide Report"
                : "View Report"}
            </button>

            {!isCompleted(task) && (
              <p className="mt-2 text-xs text-slate-500">
                Report is available only after completion.
              </p>
            )}

            {selectedTask?.id === task.id && (
              <ReportViewer taskData={selectedTask} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default ResearchHistory;
