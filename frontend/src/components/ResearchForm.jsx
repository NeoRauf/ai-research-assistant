import { useState } from "react";
import { createResearchTask } from "../api/researchApi";
import TaskStatus from "./TaskStatus";

function ResearchForm({ onTaskCreated }) {
  const [topic, setTopic] = useState("");
  const [createdTask, setCreatedTask] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (!topic.trim()) {
      setErrorMessage("Please enter a research topic.");
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage("");
      setCreatedTask(null);

      const data = await createResearchTask(topic);

      console.log("Created research task:", data);
      setCreatedTask(data);

      if (onTaskCreated) {
        onTaskCreated();
      }
      } catch (error) {
    console.error(error);
    setErrorMessage(error.message || "Something went wrong while creating the task.");
  } finally {
      setIsLoading(false);
    }
  }

  const taskId = createdTask?.id || createdTask?.task_id || createdTask?.job_id;

  return (
    <div className="w-full max-w-2xl">
      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
      >
        <label
          htmlFor="topic"
          className="block text-sm font-medium text-slate-300"
        >
          Research Topic
        </label>

        <textarea
          id="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder="Example: The impact of AI on education"
          className="mt-3 min-h-32 w-full resize-none rounded-xl border border-slate-700 bg-slate-950 p-4 text-white outline-none focus:border-blue-500"
        />

        {errorMessage && (
          <p className="mt-3 rounded-lg bg-red-950 px-4 py-2 text-sm text-red-300">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="mt-4 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700"
        >
          {isLoading ? "Creating task..." : "Start Research"}
        </button>
      </form>

      {createdTask && (
        <div className="mt-5 rounded-2xl border border-green-800 bg-green-950/40 p-5">
          <h2 className="text-lg font-semibold text-green-300">
            Research task created
          </h2>

          <p className="mt-2 text-sm text-slate-300">
            Task ID:
            <span className="ml-2 font-mono text-green-200">{taskId}</span>
          </p>

          <p className="mt-2 text-sm text-slate-300">
            Status:
            <span className="ml-2 font-mono text-green-200">
              {createdTask.status}
            </span>
          </p>

          <TaskStatus taskId={taskId} />
        </div>
      )}
    </div>
  );
}

export default ResearchForm;