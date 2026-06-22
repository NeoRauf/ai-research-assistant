function ReportViewer({ taskData }) {
  const report =
    taskData?.final_report ||
    taskData?.report ||
    taskData?.result ||
    taskData?.answer;

  if (!taskData) {
    return null;
  }

  if (!report) {
    return (
      <div className="mt-5 rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <h2 className="text-lg font-semibold text-yellow-300">
          Final Report
        </h2>

        <p className="mt-3 text-sm text-slate-400">
          No final report available yet.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-2xl border border-blue-800 bg-slate-900 p-5">
      <h2 className="text-lg font-semibold text-blue-300">
        Final Report
      </h2>

      <article className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-950 p-4 text-sm leading-7 text-slate-200">
        {report}
      </article>
    </div>
  );
}

export default ReportViewer;