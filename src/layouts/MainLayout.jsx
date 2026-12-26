import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  PlayCircle,
  Brain,
  ClipboardList,
  FileText,
  Award,
  Bell,
  NotebookPen,
  Settings,
  GraduationCap,
  Presentation,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Course Catalog", path: "/courses", icon: BookOpen },
  { name: "My Learning", path: "/learning", icon: PlayCircle },
  { name: "AI Tutor", path: "/ai-tutor", icon: Brain },
  { name: "Quizzes", path: "/quizzes", icon: ClipboardList },
  { name: "Assignments", path: "/assignments", icon: FileText },
  { name: "Certificates", path: "/certificates", icon: Award },
  { name: "Notifications", path: "/notifications", icon: Bell },
  { name: "Notes & Bookmarks", path: "/notes", icon: NotebookPen },
  { name: "Instructor", path: "/instructor", icon: Presentation },
  { name: "Admin Panel", path: "/admin", icon: Settings },
];

function getUnreadCount() {
  try {
    const announcements = JSON.parse(
      localStorage.getItem("lms-announcements") || "[]"
    );
    const readIds = JSON.parse(
      localStorage.getItem("lms-read-announcements") || "[]"
    );
    return announcements.filter((item) => !readIds.includes(item.id)).length;
  } catch {
    return 0;
  }
}

export default function MainLayout() {
  const [unreadCount, setUnreadCount] = useState(getUnreadCount);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    const updateBadge = () => setUnreadCount(getUnreadCount());

    window.addEventListener("lms-notifications-updated", updateBadge);
    window.addEventListener("storage", updateBadge);

    return () => {
      window.removeEventListener("lms-notifications-updated", updateBadge);
      window.removeEventListener("storage", updateBadge);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-slate-50 md:flex">

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex h-16 w-full box-border items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 shadow-sm md:hidden" style={{ paddingLeft: "16px", paddingRight: "16px" }}>
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          className="order-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-white transition hover:bg-violet-700"
        >
          <Menu size={22} />
        </button>

        <div className="order-1 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white"   >
            <GraduationCap size={21} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">VertexLearn AI</p>
            <p className="text-[10px] font-medium tracking-wider text-slate-400">
              LEARNING PLATFORM
            </p>
          </div>
        </div>
      </header>

      {/* Mobile Overlay */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] shrink-0 flex-col overflow-y-auto border-r border-slate-800 bg-[#111827] p-5 text-white shadow-2xl transition-transform duration-300 ease-in-out md:sticky md:top-0 md:h-screen md:w-64 md:translate-x-0 md:shadow-none ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between md:mb-10" style={{ padding: "20px" }}>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-violet-600 p-2.5 text-white shadow-lg shadow-violet-950/40" style={{ padding: "10px" }}>
              <GraduationCap size={26} />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight text-white">
                VertexLearn AI
              </h2>
              <p className="text-xs text-slate-400">LMS  with AI Tutor</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 transition hover:bg-slate-700 hover:text-white md:hidden"
          >
            <X size={21} />
          </button>
        </div>

        <p style={{ padding: "10px" }} className="mb-3 hidden px-3 text-[15px] font-bold uppercase tracking-[0.18em] text-slate-500 md:block">
          Workspace
        </p>

        <nav className="flex flex-1 flex-col gap-2" style={{ padding: "10px" }}>
          {navigation.map((item) => {
            const Icon = item.icon;
            const isNotifications = item.path === "/notifications";

            return (
              <NavLink style={{ padding: "20px" }}
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[46px] shrink-0 items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-violet-600 text-white shadow-lg shadow-violet-950/30"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                <span className="flex-1">{item.name}</span>

                {isNotifications && unreadCount > 0 && (
                  <span className="min-w-5 rounded-full bg-rose-500 px-1.5 py-0.5 text-center text-xs font-bold text-white">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        

        <div className="mt-6 border-t border-slate-800 pt-5" style={{ padding: "20px" }}>
          <p className="text-xs font-semibold text-slate-300">LMS-AI Platform</p>
          <p className="mt-1 text-[11px] text-slate-00">
            Learning made smarter.
          </p>
        </div>
      </aside>

      {/* Page Content */}
      <main className="min-w-0 flex-1 p-5 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}






