
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SprintReports from "./pages/SprintReports";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Resources from "./pages/Resources";
import MoMGenerator from "./pages/MoMGenerator";


function ComingSoon({ title }) {
  return (
    <div className="glass flex min-h-[350px] flex-col items-center justify-center rounded-3xl p-8 text-center">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      <p className="mt-3 text-sm text-slate-400">
        This module is under development.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/sprints" element={<SprintReports />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/mom" element={<MoMGenerator />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
