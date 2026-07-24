import Sidebar from "../components/common/Sidebar";
import Navbar from "../components/common/Navbar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-950">

      <Sidebar />

      <div className="flex-1 flex flex-col">

        <Navbar />

        <main className="flex-1 p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-auto">
          {children}
        </main>

      </div>

    </div>
  );
}