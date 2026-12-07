
import {
    Search,
    Bell,
    CalendarDays,
    ChevronDown,
    Command,
  } from "lucide-react";
  
  export default function Navbar() {
    return (
      <header className="glass flex min-h-[76px] items-center justify-between rounded-2xl px-6 py-3">
  
        {/* Page heading */}
        <div>
          <p className="text-xs text-slate-400">
            Ford Project / Workspace
          </p>
          <h2 className="mt-1 text-xl font-semibold text-white">
            Sprint Dashboard
          </h2>
        </div>
  
        {/* Right section */}
        <div className="flex items-center gap-5">
  
          {/* Search */}
          <div className="hidden items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 md:flex">
            <Search size={17} className="text-slate-400" />
  
            <input
              type="text"
              placeholder="Search anything..."
              className="w-40 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            />
  
            <span className="flex items-center gap-1 rounded-md border border-white/10 px-1.5 py-1 text-[10px] text-slate-400">
              <Command size={11} /> K
            </span>
          </div>
  
          {/* Date */}
          <div className="hidden items-center gap-2 text-sm text-slate-400 lg:flex">
            <CalendarDays size={17} />
            <span>{new Date().toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}</span>
          </div>
  
          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            className="relative rounded-xl border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <Bell size={19} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-400 shadow-lg shadow-blue-400/70" />
          </button>
  
          {/* Profile */}
          <button className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-2 transition hover:bg-white/10">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 font-bold text-white">
              F
            </div>
  
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-white">
                Ford Admin
              </p>
              <p className="text-xs text-slate-400">
                Project Workspace
              </p>
            </div>
  
            <ChevronDown size={15} className="text-slate-400" />
          </button>
  
        </div>
      </header>
    );
  }
  