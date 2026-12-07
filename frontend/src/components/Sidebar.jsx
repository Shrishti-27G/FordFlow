
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ChartNoAxesCombined,
  Users,
  ClipboardList,
  Settings,
  HelpCircle,
  Zap,
  ChevronLeft,
} from "lucide-react";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Dashboard", path: "/", icon: LayoutDashboard },
      { name: "Sprint Reports", path: "/sprints", icon: ChartNoAxesCombined },
      { name: "Resources", path: "/resources", icon: Users },
      { name: "MoM Generator", path: "/mom", icon: ClipboardList },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="glass flex h-[calc(100vh-32px)] w-[260px] flex-col rounded-3xl p-5">
      
      {/* Brand */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/30">
          <Zap size={23} className="text-white" fill="white" />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide text-white">
            FORD<span className="text-blue-400">FLOW</span>
          </h1>
          <p className="text-[10px] tracking-[2px] text-slate-400">
            SPRINT AUTOMATION
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1">
        {navigation.map((group) => (
          <div key={group.title} className="mb-7">
            <p className="mb-4 px-3 text-[10px] font-semibold tracking-[2px] text-slate-500">
              {group.title}
            </p>

            <div className="space-y-2">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-300 ${
                        isActive
                          ? "border border-blue-400/20 bg-blue-500/20 text-blue-300 shadow-lg shadow-blue-500/10"
                          : "text-slate-400 hover:bg-white/5 hover:text-white"
                      }`
                    }
                  >
                    <Icon size={19} />
                    <span className="font-medium">{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom section */}
      <div className="space-y-2 border-t border-white/10 pt-5">
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white">
          <Settings size={18} />
          Settings
        </button>

        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white">
          <HelpCircle size={18} />
          Help & Support
        </button>

        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 font-bold text-white">
            F
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white">Ford Project</p>
            <p className="text-xs text-slate-400">Sprint Workspace</p>
          </div>

          <ChevronLeft size={16} className="rotate-180 text-slate-500" />
        </div>
      </div>
    </aside>
  );
}
