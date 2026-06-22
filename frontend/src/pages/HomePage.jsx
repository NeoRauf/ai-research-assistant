import ResearchForm from "../components/ResearchForm";
import ResearchHistory from "../components/ResearchHistory";
import heroImage from "../assets/hero.png";
import { useState } from "react";

function HomePage() {
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);

  function handleTaskCreated() {
    setHistoryRefreshKey((previousKey) => previousKey + 1);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <header className="flex items-center justify-between border-b border-slate-800 pb-5">
          <div>
            <h1 className="text-2xl font-bold text-blue-400">
              AI Research Assistant
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Research automation powered by FastAPI, PostgreSQL, and React.
            </p>
          </div>

          
        </header>

        <section className="grid items-center gap-10 py-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-300">
              Research Agent
            </p>

            <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
              Generate structured research reports from any topic.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
              Enter a topic, create a research task, track its status, and view
              the final report when the backend completes the job.
            </p>

            <ResearchForm onTaskCreated={handleTaskCreated} />
          </div>

          <div className="hidden rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl lg:block">
            <img
              src={heroImage}
              alt="AI research assistant illustration"
              className="w-full rounded-2xl object-cover"
            />

            <div className="mt-5 rounded-2xl bg-slate-950 p-5">
              <p className="text-sm font-semibold text-blue-300">
                Current features
              </p>

              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li>• Create research tasks</li>
                <li>• Poll task status automatically</li>
                <li>• Display final reports</li>
                <li>• View research history</li>
              </ul>
            </div>
          </div>
        </section>

        <ResearchHistory refreshKey={historyRefreshKey} />
      </div>
    </main>
  );
}

export default HomePage;