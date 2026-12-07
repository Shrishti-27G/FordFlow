
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="min-h-screen p-4 md:p-5">
      <div className="mx-auto flex max-w-[1800px] gap-5">

        {/* Sidebar */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Main Content */}
        <main className="min-w-0 flex-1 space-y-5">

          {/* Top Navbar */}
          <Navbar />

          {/* Page Content */}
          <section className="min-h-[calc(100vh-130px)]">
            <Outlet />
          </section>

          {/* Footer */}
          <footer className="py-3 text-center text-xs text-slate-500">
            © 2026 Ford Sprint Automation | Powered by Spring Boot
          </footer>

        </main>
      </div>
    </div>
  );
}
