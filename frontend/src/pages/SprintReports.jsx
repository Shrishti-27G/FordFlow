
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Download,
  RefreshCw,
  FileSpreadsheet,
  CheckCircle2,
  Clock3,
  ListTodo,
  AlertCircle,
  Search,
  Filter,
  Target,
} from "lucide-react";

const API_URL = "http://localhost:8080/api";

export default function SprintReports() {
  const [sprint, setSprint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloading, setDownloading] = useState(false);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchSprint = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API_URL}/sprints/1`);
      setSprint(response.data);
    } catch (err) {
      setError(
        "Unable to load sprint data. Make sure your Spring Boot backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSprint();
  }, []);

  const stories = sprint?.userStories || [];

  const completed = stories.filter(
    (story) => story.status?.toLowerCase() === "done"
  ).length;

  const inProgress = stories.filter(
    (story) => story.status?.toLowerCase() === "in progress"
  ).length;

  const pending = stories.filter(
    (story) => story.status?.toLowerCase() === "to do"
  ).length;

  const percentage = stories.length
    ? Math.round((completed / stories.length) * 100)
    : 0;

  // Search and filter logic
  const filteredStories = stories.filter((story) => {
    const matchesSearch =
      story.jiraId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.title?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      story.status?.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const downloadExcel = async () => {
    try {
      setDownloading(true);

      const response = await axios.get(
        `${API_URL}/reports/sprint/1/excel`,
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");
      link.href = url;
      link.download = "Ford_Sprint_Report.xlsx";

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert("Unable to download Excel report. Please check the backend.");
    } finally {
      setDownloading(false);
    }
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "done":
        return "bg-emerald-400/10 text-emerald-400 border-emerald-400/20";
      case "in progress":
        return "bg-amber-400/10 text-amber-400 border-amber-400/20";
      default:
        return "bg-rose-400/10 text-rose-400 border-rose-400/20";
    }
  };

  if (loading) {
    return (
      <div className="glass flex min-h-[350px] items-center justify-center rounded-3xl">
        <div className="text-center">
          <RefreshCw className="mx-auto animate-spin text-blue-400" size={30} />
          <p className="mt-4 text-sm text-slate-400">
            Loading sprint report...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass flex min-h-[350px] flex-col items-center justify-center rounded-3xl p-8 text-center">
        <AlertCircle size={35} className="text-rose-400" />
        <p className="mt-4 text-white">{error}</p>
        <button
          onClick={fetchSprint}
          className="glow-button mt-5 rounded-xl px-5 py-3 text-sm font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm tracking-widest text-blue-400">
            REPORTING CENTER
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white">
            Sprint Reports
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Track sprint performance and download detailed reports.
          </p>
        </div>

        <button
          onClick={downloadExcel}
          disabled={downloading}
          className="glow-button flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
        >
          {downloading ? (
            <RefreshCw size={18} className="animate-spin" />
          ) : (
            <Download size={18} />
          )}
          {downloading ? "Downloading..." : "Export Excel"}
        </button>
      </div>

      {/* Sprint Information */}
      <div className="glass rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-widest text-slate-400">
              CURRENT SPRINT
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              {sprint.sprintName}
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              {sprint.goal}
            </p>
          </div>

          <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 px-4 py-3">
            <p className="text-xs text-blue-300">Sprint ID</p>
            <p className="mt-1 text-xl font-bold text-white">
              #{sprint.id}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-8 border-t border-white/10 pt-5 text-sm">
          <div>
            <p className="text-xs text-slate-500">Start Date</p>
            <p className="mt-1 text-slate-200">{sprint.startDate}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">End Date</p>
            <p className="mt-1 text-slate-200">{sprint.endDate}</p>
          </div>
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <StatCard
          title="Total Stories"
          value={stories.length}
          subtitle="Stories in current sprint"
          icon={ListTodo}
          color="text-blue-400"
          accent="border-blue-400/20"
        />

        <StatCard
          title="Completed Stories"
          value={completed}
          subtitle="Successfully completed"
          icon={CheckCircle2}
          color="text-emerald-400"
          accent="border-emerald-400/20"
        />

        <StatCard
          title="Completion Rate"
          value={`${percentage}%`}
          subtitle="Overall sprint progress"
          icon={Target}
          color="text-cyan-400"
          accent="border-cyan-400/20"
        />

      </div>

      {/* Sprint Progress */}
      <div className="glass rounded-2xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-white">
              Sprint Completion
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Overall user story completion
            </p>
          </div>

          <span className="text-xl font-bold text-blue-400">
            {percentage}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-700"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-5 text-xs">
          <span className="text-emerald-400">
            ● {completed} Done
          </span>
          <span className="text-amber-400">
            ● {inProgress} In Progress
          </span>
          <span className="text-rose-400">
            ● {pending} To Do
          </span>
        </div>
      </div>

      {/* User Stories */}
      <div className="glass overflow-hidden rounded-2xl">

        {/* Table Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-6">
          <div>
            <h2 className="text-lg font-semibold text-white">
              User Stories
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Search, filter and manage sprint story visibility
            </p>
          </div>

          <span className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300">
            {filteredStories.length} of {stories.length} Records
          </span>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4 border-b border-white/10 p-5">

          {/* Search */}
          <div className="relative w-full">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Jira ID or user story title..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400/50 focus:bg-white/[0.06]"
            />
          </div>

          {/* Status Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 flex items-center gap-2 text-xs text-slate-400">
              <Filter size={15} />
              Status:
            </span>

            {[
              { label: "All", count: stories.length },
              { label: "Done", count: completed },
              { label: "In Progress", count: inProgress },
              { label: "To Do", count: pending },
            ].map((filter) => (
              <button
                key={filter.label}
                onClick={() => setStatusFilter(filter.label)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-200 ${
                  statusFilter === filter.label
                    ? "border-blue-400/40 bg-blue-500/20 text-blue-300"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {filter.label}
                <span className="ml-2 opacity-70">
                  {filter.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Stories Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-6 py-4">Jira ID</th>
                <th className="px-6 py-4">User Story</th>
                <th className="px-6 py-4">Assigned Resource</th>
                <th className="px-6 py-4">Story Points</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredStories.map((story) => (
                <tr
                  key={story.id}
                  className="border-t border-white/5 transition hover:bg-white/[0.03]"
                >
                  <td className="px-6 py-4 text-sm font-medium text-blue-400">
                    {story.jiraId}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-200">
                    {story.title}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-400">
                    {story.assignedResource?.employeeName || "Unassigned"}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-300">
                    {story.storyPoints ?? "-"}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle(story.status)}`}
                    >
                      {story.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredStories.length === 0 && (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <Search size={30} className="text-slate-500" />

            <p className="mt-4 font-medium text-white">
              No matching user stories found
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Try changing your search or status filter.
            </p>

            <button
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("All");
              }}
              className="mt-4 text-sm font-medium text-blue-400 transition hover:text-cyan-400"
            >
              Clear Search and Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color, accent }) {
  return (
    <div className={`glass glass-hover rounded-2xl border ${accent} p-5`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>

        <span className="rounded-xl bg-white/[0.05] p-3">
          <Icon size={22} className={color} />
        </span>
      </div>

      <h3 className="mt-5 text-3xl font-bold text-white">
        {value}
      </h3>
    </div>
  );
}
