
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  Mail,
  Briefcase,
  RefreshCw,
  Search,
  Filter,
  UserRound,
  ShieldCheck,
} from "lucide-react";

const API_URL = "http://localhost:8080/api";

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");

  const fetchResources = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API_URL}/resources`);
      setResources(response.data);
    } catch (err) {
      console.error("Error fetching resources:", err);
      setError("Unable to load resources. Please check the backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const roles = [
    "All",
    ...new Set(resources.map((r) => r.role).filter(Boolean)),
  ];

  const filteredResources = resources.filter((resource) => {
    const matchesSearch = `${resource.employeeName} ${resource.email} ${resource.role}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesRole =
      selectedRole === "All" || resource.role === selectedRole;

    return matchesSearch && matchesRole;
  });

  const getInitials = (name) =>
    name
      ?.split(" ")
      .map((part) => part.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U";

  const getRoleColor = (role) => {
    const colors = {
      Developer: "border-blue-400/20 bg-blue-400/10 text-blue-300",
      Tester: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
      "Backend Developer":
        "border-violet-400/20 bg-violet-400/10 text-violet-300",
    };

    return (
      colors[role] ||
      "border-cyan-400/20 bg-cyan-400/10 text-cyan-300"
    );
  };

  return (
    <div className="space-y-7">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm tracking-widest text-blue-400">
            TEAM MANAGEMENT
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
            Resource Management
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            View and manage resources assigned to the Ford project.
          </p>
        </div>

        <button
          onClick={fetchResources}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-white disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        <div className="glass glass-hover rounded-2xl border border-blue-400/15 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Total Resources</p>
              <h2 className="mt-3 text-3xl font-bold text-white">
                {resources.length}
              </h2>
              <p className="mt-2 text-xs text-slate-500">
                Members in the project
              </p>
            </div>

            <div className="rounded-xl bg-blue-400/10 p-4 text-blue-400">
              <Users size={25} />
            </div>
          </div>
        </div>

        <div className="glass glass-hover rounded-2xl border border-cyan-400/15 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Available Roles</p>
              <h2 className="mt-3 text-3xl font-bold text-white">
                {roles.length - 1}
              </h2>
              <p className="mt-2 text-xs text-slate-500">
                Different role categories
              </p>
            </div>

            <div className="rounded-xl bg-cyan-400/10 p-4 text-cyan-400">
              <Briefcase size={25} />
            </div>
          </div>
        </div>

      </div>

      {/* Resource Directory */}
      <div className="glass overflow-hidden rounded-2xl">

        {/* Directory Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-6">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Project Resources
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Employee directory and contact information
            </p>
          </div>

          <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300">
            {filteredResources.length} of {resources.length} Members
          </span>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4 border-b border-white/10 p-5">

          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by employee name, email or role..."
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400/50"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 flex items-center gap-2 text-xs text-slate-400">
              <Filter size={15} />
              Filter by role:
            </span>

            {roles.map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                  selectedRole === role
                    ? "border-blue-400/40 bg-blue-500/20 text-blue-300"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-[250px] flex-col items-center justify-center">
            <RefreshCw
              size={28}
              className="animate-spin text-blue-400"
            />
            <p className="mt-4 text-sm text-slate-400">
              Loading project resources...
            </p>
          </div>
        ) : error ? (
          <div className="flex min-h-[250px] flex-col items-center justify-center p-6 text-center">
            <ShieldCheck size={32} className="text-rose-400" />
            <p className="mt-4 text-sm text-rose-400">{error}</p>
            <button
              onClick={fetchResources}
              className="mt-4 text-sm text-blue-300 hover:text-blue-200"
            >
              Try Again
            </button>
          </div>
        ) : filteredResources.length === 0 ? (
          <div className="flex min-h-[250px] flex-col items-center justify-center p-6 text-center">
            <UserRound size={35} className="text-slate-500" />
            <p className="mt-4 font-medium text-white">
              No resources found
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Try another search term or role filter.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedRole("All");
              }}
              className="mt-4 text-sm text-blue-400 hover:text-cyan-400"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Employee</th>
                    <th className="px-6 py-4">Email Address</th>
                    <th className="px-6 py-4">Role</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredResources.map((resource) => (
                    <tr
                      key={resource.id}
                      className="border-t border-white/5 transition hover:bg-white/[0.03]"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 text-sm font-bold text-blue-300">
                            {getInitials(resource.employeeName)}
                          </div>

                          <span className="font-medium text-white">
                            {resource.employeeName}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-400">
                        <span className="flex items-center gap-2">
                          <Mail size={15} className="text-slate-500" />
                          {resource.email}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium ${getRoleColor(resource.role)}`}
                        >
                          {resource.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Resource Cards */}
            <div className="grid grid-cols-1 gap-3 p-4 md:hidden">
              {filteredResources.map((resource) => (
                <div
                  key={resource.id}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 font-bold text-blue-300">
                      {getInitials(resource.employeeName)}
                    </div>

                    <div className="min-w-0">
                      <p className="font-medium text-white">
                        {resource.employeeName}
                      </p>
                      <p className="mt-1 truncate text-xs text-slate-400">
                        {resource.email}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs ${getRoleColor(resource.role)}`}
                    >
                      {resource.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
