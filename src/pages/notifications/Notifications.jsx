import { useState } from "react";
import {
  Bell, Megaphone, CheckCheck, Trash2, Send, BookOpen,
  Info, AlertCircle, Sparkles, Clock, ShieldCheck,
  CircleCheck, Filter
} from "lucide-react";

const ANNOUNCEMENT_KEY = "lms-announcements";
const READ_KEY = "lms-read-announcements";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function notifySidebarBadge() {
  window.dispatchEvent(new Event("lms-notifications-updated"));
}

const initialAnnouncements = [
  {
    id: 1,
    title: "Welcome to Vertexon LMS!",
    message: "Welcome to your learning platform. Explore courses, complete quizzes and track your progress.",
    category: "General",
    date: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Complete your pending assignments",
    message: "Remember to submit your pending assignments before their deadlines.",
    category: "Reminder",
    date: new Date().toISOString(),
  },
];

export default function Notifications() {
  const [role, setRole] = useState("Student");
  const [announcements, setAnnouncements] = useState(() => {
    const saved = readStorage(ANNOUNCEMENT_KEY, null);
    if (saved) return saved;

    localStorage.setItem(ANNOUNCEMENT_KEY, JSON.stringify(initialAnnouncements));
    return initialAnnouncements;
  });

  const [readIds, setReadIds] = useState(() => readStorage(READ_KEY, []));
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("General");
  const [filter, setFilter] = useState("All");
  const [feedback, setFeedback] = useState("");

  const unreadCount = announcements.filter(
    (item) => !readIds.includes(item.id)
  ).length;

  const readCount = announcements.length - unreadCount;

  const visibleAnnouncements = announcements.filter((item) => {
    if (filter === "Unread") return !readIds.includes(item.id);
    if (filter === "Read") return readIds.includes(item.id);
    return true;
  });

  function publishAnnouncement(event) {
    event.preventDefault();

    if (title.trim().length < 4 || message.trim().length < 10) {
      setFeedback("Please enter a title (minimum 4 characters) and message (minimum 10 characters).");
      return;
    }

    const newAnnouncement = {
      id: Date.now(),
      title: title.trim(),
      message: message.trim(),
      category,
      date: new Date().toISOString(),
    };

    const updated = [newAnnouncement, ...announcements];

    setAnnouncements(updated);
    localStorage.setItem(ANNOUNCEMENT_KEY, JSON.stringify(updated));
    notifySidebarBadge();

    setTitle("");
    setMessage("");
    setCategory("General");
    setFeedback("Announcement published successfully!");
  }

  function markAsRead(id) {
    if (readIds.includes(id)) return;

    const updated = [...readIds, id];
    setReadIds(updated);
    localStorage.setItem(READ_KEY, JSON.stringify(updated));
    notifySidebarBadge();
  }

  function markAllAsRead() {
    const updated = announcements.map((item) => item.id);
    setReadIds(updated);
    localStorage.setItem(READ_KEY, JSON.stringify(updated));
    notifySidebarBadge();
  }

  function deleteAnnouncement(id) {
    const updated = announcements.filter((item) => item.id !== id);
    const updatedReadIds = readIds.filter((readId) => readId !== id);

    setAnnouncements(updated);
    setReadIds(updatedReadIds);

    localStorage.setItem(ANNOUNCEMENT_KEY, JSON.stringify(updated));
    localStorage.setItem(READ_KEY, JSON.stringify(updatedReadIds));
    notifySidebarBadge();
  }

  function getCategoryIcon(itemCategory) {
    if (itemCategory === "Important") return AlertCircle;
    if (itemCategory === "Course Update") return BookOpen;
    if (itemCategory === "Reminder") return Clock;
    if (itemCategory === "General") return Info;
    return Megaphone;
  }

  const stats = [
    { icon: Bell, label: "Total Notifications", value: announcements.length },
    { icon: Bell, label: "Unread", value: unreadCount },
    { icon: CircleCheck, label: "Read", value: readCount },
  ];

  return (
    <div className="space-y-8 pb-8" >
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#111827] via-[#25204b] to-[#5b21b6] p-7 text-white shadow-xl sm:p-9" style={{ marginBottom:"20px" }}>
        <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100" style={{ padding:"10px",marginBottom:"10px" }}>
              <Sparkles size={14} /> COMMUNICATION CENTER
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Notifications & Announcements
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base" style={{ marginBottom:"10px" }}>
              Stay connected with your learning journey. Never miss important
              updates, reminders, and announcements.
            </p>
          </div>

          <div className="relative flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm" style={{ padding:"10px" ,marginBottom:"20px"}}> 
            <div className="rounded-xl bg-white/15 p-2.5">
              <ShieldCheck size={21} />
            </div>
            <div>
              <p className="text-xs text-slate-300">Demo role</p>
              <select
                value={role}
                onChange={(event) => setRole(event.target.value)}
                className="mt-1 max-w-32 bg-transparent text-sm font-bold text-white outline-none"
              >
                <option className="text-slate-900">Student</option>
                <option className="text-slate-900">Instructor</option>
                <option className="text-slate-900">Admin</option>
              </select>
            </div>
          </div>
        </div>

        <div className="relative mt-7 grid w-full max-w-2xl grid-cols-3 gap-3">
          <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-white/10 bg-white/10 px-2 py-4 text-center">
            <p className="text-3xl font-bold leading-tight tabular-nums">{unreadCount}</p>
            <p className="mt-2 text-xs font-medium text-slate-300">Unread Updates</p>
          </div>
          <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-white/10 bg-white/10 px-2 py-4 text-center">
            <p className="text-3xl font-bold leading-tight tabular-nums">{announcements.length}</p>
            <p className="mt-2 text-xs font-medium text-slate-300">Total Updates</p>
          </div>
          <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-white/10 bg-white/10 px-2 py-4 text-center">
            <p className="text-3xl font-bold leading-tight tabular-nums">{readCount}</p>
            <p className="mt-2 text-xs font-medium text-slate-300">Already Read</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3" style={{ marginBottom:"20px" }}>
        {stats.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-violet-50 p-3 text-violet-700 group-hover:bg-violet-100">
                <Icon size={21} />
              </div>
              <Sparkles size={16} className="text-slate-300" />
            </div>
            <p className="mt-4 text-2xl font-bold text-slate-900">{value}</p>
            <p className="mt-1 text-sm font-medium text-slate-500">{label}</p>
          </div>
        ))}
      </section>

      {(role === "Instructor" || role === "Admin") && (
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm" style={{ padding:"20px",marginBottom:"20px" }}>
          <div className="bg-gradient-to-r from-violet-50 to-indigo-50/50 p-6 sm:p-7" >
            <div className="flex items-center gap-4" style={{ padding:"10px" }}>
              <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 p-3.5 text-white shadow-lg shadow-violet-200" style={{ padding:"10px" }}>
                <Megaphone size={25} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Create Announcement
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Share important updates with learners.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={publishAnnouncement} className="space-y-5 p-6 sm:p-7">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700" style={{ padding:"10px" }}>
                Announcement Title
              </label>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={100}
                placeholder="e.g. New course available"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
              />
              <p className="mt-1 text-right text-xs text-slate-400">
                {title.length}/100
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Message
              </label>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                maxLength={1000}
                rows={4}
                placeholder="Write your announcement here..."
                className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
              />
              <p className="mt-1 text-right text-xs text-slate-400">
                {message.length}/1000
              </p>
            </div>

            <div className="max-w-sm">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Category
              </label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
              >
                <option>General</option>
                <option>Course Update</option>
                <option>Reminder</option>
                <option>Important</option>
              </select>
            </div>

            {feedback && (
              <p
                className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                  feedback.includes("successfully")
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-600"
                }`}
                role="status"
              >
                {feedback}
              </p>
            )}

            <button style={{ padding:"10px",marginTop:"20px" }}
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-700 active:translate-y-0"
            >
              <Send size={17} /> Publish Announcement
            </button>
          </form>
        </section>
      )}

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" style={{ padding:"20px" }}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-violet-50 p-2.5 text-violet-700">
                <Bell size={21} />
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                Notification Center
              </h2>
            </div>
            <p className="mt-2 text-sm text-slate-500" style={{ padding:"10px" }}>
              You have {unreadCount} unread notification{unreadCount === 1 ? "" : "s"}.
            </p>
          </div>

          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-200 px-4 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <CheckCheck size={17} /> Mark all as read
          </button>
        </div>

        <div className="my-6 flex flex-wrap items-center gap-2 border-b border-slate-100 pb-5" style={{ padding:"20px" }}>
          <span className="mr-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
            <Filter size={14} /> Filter
          </span>
          {["All", "Unread", "Read"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === item
                  ? "bg-violet-600 text-white shadow-md shadow-violet-200"
                  : "bg-slate-100 text-slate-600 hover:bg-violet-50 hover:text-violet-700"
              }`}
            >
              {item}
              {item === "Unread" && (
                <span className="ml-2 text-xs opacity-80">{unreadCount}</span>
              )}
            </button>
          ))}
        </div>

        <div className="space-y-3" style={{ marginTop:"20px" }}>
          {visibleAnnouncements.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 px-5 py-14 text-center" style={{ padding:"20px" }}>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-slate-300 shadow-sm">
                <Bell size={30} />
              </div>
              <h3 className="mt-4 font-bold text-slate-800">
                No notifications found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                There are no notifications in this filter.
              </p>
            </div>
          ) : (
            visibleAnnouncements.map((item) => {
              const isRead = readIds.includes(item.id);
              const Icon = getCategoryIcon(item.category);

              return (
                <article
                  key={item.id}
                  className={`group rounded-2xl border p-4 transition duration-200 hover:shadow-md sm:p-5 ${
                    isRead
                      ? "border-slate-200 bg-white hover:border-violet-200"
                      : "border-violet-200 bg-violet-50/40 hover:border-violet-300"
                  }`}
                >
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className={`shrink-0 rounded-xl p-3 ${
                      isRead
                        ? "bg-slate-100 text-slate-500"
                        : "bg-violet-100 text-violet-700"
                    }`}>
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-900">
                          {item.title}
                        </h3>
                        {!isRead && (
                          <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-violet-700">
                            New
                          </span>
                        )}
                      </div>

                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                        {item.message}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-600">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={13} />
                          {new Date(item.date).toLocaleString()}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-4">
                        {!isRead && (
                          <button
                            onClick={() => markAsRead(item.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:underline"
                          >
                            <CheckCheck size={14} /> Mark as read
                          </button>
                        )}

                        {(role === "Instructor" || role === "Admin") && (
                          <button
                            onClick={() => deleteAnnouncement(item.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-red-500 hover:text-red-700 hover:underline"
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        )}

                        {isRead && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                            <CheckCheck size={14} /> Read
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4 text-center" style={{ padding:"20px" }}>
          <p className="text-xs text-slate-400">
            Showing {visibleAnnouncements.length} of {announcements.length} notifications
          </p>
        </div>
      </section>
    </div>
  );
}

