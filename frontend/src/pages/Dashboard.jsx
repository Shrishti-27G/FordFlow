
import { useEffect, useState } from "react";
import axios from "axios";

import {
  Users,
  CheckCircle2,
  ClipboardList,
  TrendingUp,
  Clock3,
  ArrowUpRight,
  RefreshCw,
  CalendarDays, CalendarRange
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import GlassCard from "../components/GlassCard";

const API_URL = "http://localhost:8080/api";

// Clearly labelled illustrative data: backend has no daily history yet.
const sampleSprintData = [
  { day: "Mon", completed: 2 },
  { day: "Tue", completed: 4 },
  { day: "Wed", completed: 3 },
  { day: "Thu", completed: 6 },
  { day: "Fri", completed: 5 },
  { day: "Sat", completed: 8 },
  { day: "Sun", completed: 7 },
];


const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};


export default function Dashboard() {
  const [resources, setResources] = useState([]);
  const [sprint, setSprint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [resourcesResponse, sprintResponse] = await Promise.all([
        axios.get(`${API_URL}/resources`),
        axios.get(`${API_URL}/sprints/1`),
      ]);

      setResources(resourcesResponse.data || []);
      setSprint(sprintResponse.data);
    } catch (err) {
      console.error("Dashboard API error:", err);
      setError("Unable to load dashboard data. Please check the backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const stories = sprint?.userStories || [];

  const completedStories = stories.filter(
    (story) => story.status?.toLowerCase() === "done"
  );

  const inProgressStories = stories.filter(
    (story) => story.status?.toLowerCase() === "in progress"
  );

  const todoStories = stories.filter(
    (story) => story.status?.toLowerCase() === "to do"
  );

  const totalStories = stories.length;

  const completionPercentage =
    totalStories > 0
      ? Math.round((completedStories.length / totalStories) * 100)
      : 0;


  const startDate = sprint?.startDate
    ? new Date(`${sprint.startDate}T00:00:00`)
    : null;

  const endDate = sprint?.endDate
    ? new Date(`${sprint.endDate}T00:00:00`)
    : null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sprintDuration =
    startDate && endDate
      ? Math.round((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1
      : 0;

  const daysRemaining =
    endDate && today <= endDate
      ? Math.max(
        0,
        Math.ceil((endDate - today) / (1000 * 60 * 60 * 24))
      )
      : 0;

  const sprintStatus = !startDate || !endDate
    ? "Dates unavailable"
    : today < startDate
      ? "Upcoming"
      : today > endDate
        ? "Completed"
        : "Active";

  const sprintStatusColor =
    sprintStatus === "Active"
      ? "text-emerald-400"
      : sprintStatus === "Upcoming"
        ? "text-amber-400"
        : "text-slate-400";


  const activities = [...stories].reverse();

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "done":
        return "text-emerald-400";
      case "in progress":
        return "text-amber-400";
      default:
        return "text-rose-400";
    }
  };

  if (loading) {
    return (
      <div className="glass flex min-h-[350px] items-center justify-center rounded-2xl">
        <div className="text-center">
          <RefreshCw className="mx-auto animate-spin text-blue-400" size={28} />
          <p className="mt-4 text-sm text-slate-400">
            Loading dashboard data...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass rounded-2xl p-8 text-center">
        <p className="text-red-400">{error}</p>
        <button
          onClick={fetchDashboardData}
          className="glow-button mt-5 rounded-xl px-5 py-2 text-sm font-semibold text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Welcome section */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-blue-400">OVERVIEW</p>
          <h1 className="mt-2 text-3xl font-bold text-white">
            Welcome to FordFlow
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Monitor sprint progress and team performance.
          </p>
        </div>

        <div className="glass flex items-center gap-4 rounded-xl px-5 py-4">
          <div className="rounded-lg bg-blue-500/20 p-3 text-blue-400">
            <Clock3 size={22} />
          </div>

          <div>
            <p className="text-xs text-slate-400">Current Sprint</p>

            <p className="text-sm font-semibold text-white">
              {sprint?.sprintName || "Sprint 1"}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              {formatDate(sprint?.startDate)} – {formatDate(sprint?.endDate)}
            </p>
          </div>
        </div>

      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <GlassCard
          title="Total Resources"
          value={resources.length}
          subtitle="Team members"
          icon={Users}
          iconColor="text-blue-400"
        />

        <GlassCard
          title="Total User Stories"
          value={totalStories}
          subtitle="Current sprint"
          icon={ClipboardList}
          iconColor="text-violet-400"
        />

        <GlassCard
          title="Completed Stories"
          value={completedStories.length}
          subtitle="Successfully completed"
          icon={CheckCircle2}
          iconColor="text-emerald-400"
        />

        <GlassCard
          title="Sprint Completion"
          value={`${completionPercentage}%`}
          subtitle="Overall progress"
          icon={TrendingUp}
          iconColor="text-cyan-400"
        />
      </div>

      {/* Chart and progress */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 ">
        <div className="glass rounded-2xl p-6 xl:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Sprint Activity
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Illustrative weekly completion trend
              </p>
            </div>

            <span className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs text-blue-300">
              Sample Data
            </span>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sampleSprintData}>
                <defs>
                  <linearGradient
                    id="completionGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#ffffff12"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  stroke="#64748b"
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  stroke="#64748b"
                  tickLine={false}
                  axisLine={false}
                />

                <Tooltip
                  contentStyle={{
                    background: "#101f36",
                    border: "1px solid #334155",
                    borderRadius: "12px",
                    color: "#fff",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="completed"
                  stroke="#60A5FA"
                  strokeWidth={3}
                  fill="url(#completionGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Dynamic progress card */}
        <div className="glass flex flex-col justify-between rounded-2xl p-6">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Sprint Progress
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {sprint?.sprintName || "Sprint 1"} completion status
            </p>
          </div>

          <div className="my-8 flex justify-center">
            <div
              className="relative flex h-40 w-40 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#3b82f6 0% ${completionPercentage}%, #ffffff12 ${completionPercentage}% 100%)`,
              }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-[#101d32]">
                <span className="text-3xl font-bold text-white">
                  {completionPercentage}%
                </span>
                <span className="text-xs text-slate-400">Completed</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Completed</span>
              <span className="text-emerald-400">
                {completedStories.length} Stories
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-slate-400">In Progress</span>
              <span className="text-amber-400">
                {inProgressStories.length} Stories
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-slate-400">To Do</span>
              <span className="text-rose-400">
                {todoStories.length} Stories
              </span>
            </div>
          </div>
        </div>




        {/* Sprint Duration Indicator */}
        <div className="glass w-full min-w-0 rounded-2xl p-6 lg:col-span-2">

          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-white">
                Sprint Duration
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Track your sprint timeline and remaining days
              </p>
            </div>

            <span
              className={`rounded-full border border-current/20 bg-white/5 px-4 py-1.5 text-xs font-semibold ${sprintStatusColor}`}
            >
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-current" />
              {sprintStatus}
            </span>
          </div>

          {/* Duration Cards */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {/* Total Duration */}
            <div className="group relative min-w-0 overflow-hidden rounded-xl border border-blue-400/15 bg-gradient-to-br from-blue-500/10 to-transparent p-6 transition-all duration-300 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-500/10">

              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-400">
                  Total Duration
                </p>

                <span className="rounded-lg bg-blue-400/10 p-2 text-blue-400">
                  <CalendarDays size={20} />
                </span>
              </div>

              <p className="mt-5 text-3xl font-bold tracking-tight text-white">
                {sprintDuration}
                <span className="ml-2 text-sm font-medium text-slate-400">
                  Days
                </span>
              </p>

              <p className="mt-3 text-xs text-slate-500">
                Complete sprint duration
              </p>
            </div>

            {/* Days Remaining */}
            <div className="group relative min-w-0 overflow-hidden rounded-xl border border-cyan-400/15 bg-gradient-to-br from-cyan-500/10 to-transparent p-6 transition-all duration-300 hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-500/10">

              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-400">
                  Days Remaining
                </p>

                <span className="rounded-lg bg-cyan-400/10 p-2 text-cyan-400">
                  <Clock3 size={20} />
                </span>
              </div>

              <p className="mt-5 text-3xl font-bold tracking-tight text-cyan-400">
                {sprintStatus === "Active" || sprintStatus === "Upcoming"
                  ? daysRemaining
                  : 0}
                <span className="ml-2 text-sm font-medium text-slate-400">
                  Days
                </span>
              </p>

              <p className="mt-3 text-xs text-slate-500">
                Time left in this sprint
              </p>
            </div>

            {/* Sprint Timeline */}
            <div className="group relative min-w-0 overflow-hidden rounded-xl border border-violet-400/15 bg-gradient-to-br from-violet-500/10 to-transparent p-6 transition-all duration-300 hover:border-violet-400/40 hover:shadow-lg hover:shadow-violet-500/10 sm:col-span-2 xl:col-span-1">

              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-400">
                  Sprint Timeline
                </p>

                <span className="rounded-lg bg-violet-400/10 p-2 text-violet-400">
                  <CalendarRange size={20} />
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                <div>
                  <p className="text-xs font-medium tracking-wider text-slate-500">
                    START DATE
                  </p>
                  <p className="mt-2 whitespace-nowrap text-base font-semibold text-white">
                    {formatDate(sprint?.startDate)}
                  </p>
                </div>

                <div className="flex flex-1 items-center gap-2">
                  <div className="h-px flex-1 bg-gradient-to-r from-blue-400 to-violet-400" />
                  <span className="text-lg text-violet-400">→</span>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-wider text-slate-500">
                    END DATE
                  </p>
                  <p className="mt-2 whitespace-nowrap text-base font-semibold text-white">
                    {formatDate(sprint?.endDate)}
                  </p>
                </div>

              </div>

              <p className="mt-5 text-xs text-slate-500">
                Sprint start and completion dates
              </p>
            </div>

          </div>
        </div>



      </div>

      {/* Recent activities */}
      <div className="glass rounded-2xl p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Recent User Stories
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Current sprint task overview
            </p>
          </div>

          <button
            onClick={() => (window.location.href = "/sprints")}
            className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
          >
            View all <ArrowUpRight size={16} />
          </button>
        </div>

        {activities.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-400">
            No user stories available.
          </p>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-4 last:border-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-medium text-white">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {activity.jiraId || "No Jira ID"} · Assigned to{" "}
                    {activity.assignedResource?.employeeName || "Unassigned"}
                  </p>
                </div>

                <span
                  className={`text-xs font-semibold ${getStatusColor(activity.status)}`}
                >
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-center text-xs text-slate-500">
        Dashboard statistics are fetched from the backend. The weekly chart
        currently uses illustrative sample data.
      </p>
    </div>
  );
}
