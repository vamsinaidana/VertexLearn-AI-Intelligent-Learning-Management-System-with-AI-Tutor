import { useEffect, useState } from "react";
import {
  ClipboardList, Clock, CheckCircle, Send, Search,
  FileText, Award, Sparkles, X, BookOpen, RotateCcw
} from "lucide-react";

const STORAGE_KEY = "lms-assignment-submissions";

const initialAssignments = [
  {
    id: 1,
    title: "Build a Responsive Portfolio",
    course: "HTML & CSS Fundamentals",
    description:
      "Create a personal portfolio website using HTML and CSS. Include About, Skills, Projects and Contact sections.",
    dueDate: "2027-01-05",
    totalMarks: 100,
    level: "Beginner",
  },
  {
    id: 2,
    title: "JavaScript Interactive Calculator",
    course: "JavaScript for Beginners",
    description:
      "Build a calculator using JavaScript. Include addition, subtraction, multiplication and division with input validation.",
    dueDate: "2027-01-10",
    totalMarks: 100,
    level: "Intermediate",
  },
  {
    id: 3,
    title: "React Task Manager",
    course: "React Development",
    description:
      "Create a task manager application using React components and useState. Users should be able to add, complete and delete tasks.",
    dueDate: "2027-01-15",
    totalMarks: 100,
    level: "Intermediate",
  },
];

export default function Assignments() {
  const [submissions, setSubmissions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  });

  const [selected, setSelected] = useState(null);
  const [answer, setAnswer] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
  }, [submissions]);

  const getStatus = (id) => submissions[id]?.status || "Pending";

  const filteredAssignments = initialAssignments.filter((item) => {
    const matchesSearch =
      `${item.title} ${item.course} ${item.description}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || getStatus(item.id) === filter;

    return matchesSearch && matchesFilter;
  });

  const submittedCount = Object.values(submissions).filter(
    (item) => item.status === "Submitted" || item.status === "Reviewed"
  ).length;

  const reviewedCount = initialAssignments.filter(
    (item) => getStatus(item.id) === "Reviewed"
  ).length;

  const pendingCount = initialAssignments.filter(
    (item) => getStatus(item.id) === "Pending"
  ).length;

  function openAssignment(item) {
    setSelected(item);
    setAnswer(submissions[item.id]?.answer || "");
    setError("");
  }

  function submitAssignment() {
    if (answer.trim().length < 20) {
      setError("Please write at least 20 characters before submitting.");
      return;
    }

    setSubmissions((previous) => ({
      ...previous,
      [selected.id]: {
        answer: answer.trim(),
        status: "Submitted",
        submittedAt: new Date().toISOString(),
        marks: null,
        feedback: "",
      },
    }));

    setError("");
    setSelected(null);
  }

  const statusStyle = (status) => {
    if (status === "Reviewed") return "bg-emerald-50 text-emerald-700";
    if (status === "Submitted") return "bg-blue-50 text-blue-700";
    return "bg-amber-50 text-amber-700";
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-10">

      {/* Header */}
      <section>
        <div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-violet-600"  >
          <Sparkles size={16} />
          Student Workspace
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Assignments<span className="text-violet-600">.</span>
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
          Put your knowledge into practice, submit your work and track your academic progress
        </p>
      </section>

      {/* Summary banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#111827] via-[#29205c] to-violet-700 p-6 text-white shadow-lg sm:p-8" style={{ marginBottom:"20px" }}>
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-violet-300/20 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100">
              <ClipboardList size={14} /> Assignment Center
            </span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl" style={{ padding:"10px" }}>
              Learn. Practice. Achieve.
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-300">
              Complete your tasks on time and turn your learning into real-world skills.
            </p>
          </div>
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
            <Award size={42} className="text-amber-300" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" style={{ marginBottom:"20px" }}>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <ClipboardList size={22} />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">Total Assignments</p>
          <h2 className="mt-1 text-3xl font-extrabold text-slate-900">{initialAssignments.length}</h2>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Send size={22} />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">Submitted</p>
          <h2 className="mt-1 text-3xl font-extrabold text-slate-900">{submittedCount}</h2>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Clock size={22} />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">Pending</p>
          <h2 className="mt-1 text-3xl font-extrabold text-slate-900">{pendingCount}</h2>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <CheckCircle size={22} />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">Reviewed</p>
          <h2 className="mt-1 text-3xl font-extrabold text-slate-900">{reviewedCount}</h2>
        </div>
      </section>

      {/* Search and filter */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5" style={{ marginBottom:"20px" }}>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-slate-900">Your Assignments</h2>
            <p className="mt-1 text-xs text-slate-500">
              Search and track your tasks.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative sm:w-64">
               <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search assignments..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-violet-500"
            >
              <option>All</option>
              <option>Pending</option>
              <option>Submitted</option>
              <option>Reviewed</option>
            </select>
          </div>
        </div>
      </section>

      {/* Assignment cards */}
      {filteredAssignments.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center" style={{ padding:"20px" }}>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
            <FileText size={30} />
          </div>
          <h3 className="mt-4 font-bold text-slate-900">No assignments found</h3>
          <p className="mt-2 text-sm text-slate-500" style={{ padding:"10px" }}>
            Try a different search or clear your filters.
          </p>
          <button
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-violet-700"
          >
            <RotateCcw size={15} /> Reset Filters
          </button>
        </div>
      ) : (
        <section className="grid gap-5 lg:grid-cols-2">
          {filteredAssignments.map((item) => {
            const status = getStatus(item.id);
            const submission = submissions[item.id];

            return (
              <article
                key={item.id}
                className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3" style={{ padding:"10px" }}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition group-hover:bg-violet-600 group-hover:text-white"   >
                    <FileText size={23} />
                  </div>
                  <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusStyle(status)}`} style={{ padding:"10px" }}>
                    {status}
                  </span>
                </div>

                <h2 className="mt-5 text-lg font-extrabold leading-6 text-slate-900 transition group-hover:text-violet-700">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm font-semibold text-violet-600">
                  {item.course}
                </p>
                <p className="mt-3 min-h-16 text-sm leading-6 text-slate-500" style={{ padding:"10px" }}>
                  {item.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500" style={{ padding:"20px" }}>
                  <span className="flex items-center gap-1.5">
                    <Clock size={15} /> Due: {item.dueDate}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Award size={15} /> {item.totalMarks} marks
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-600">
                    {item.level}
                  </span>
                </div>

                {status === "Reviewed" && (
                  <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-800" style={{ padding:"20px" }}>
                    <p className="font-bold">
                      Marks: {submission?.marks ?? "Not available"} / {item.totalMarks}
                    </p>
                    <p className="mt-1 leading-5">
                      Feedback: {submission?.feedback || "No feedback yet."}
                    </p>
                  </div>
                )}

                <button style={{marginTop:"20px" }}
                  onClick={() => openAssignment(item)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 active:scale-[0.99]"
                >
                  {status === "Pending" ? (
                    <><Send size={16} /> Start Assignment</>
                  ) : (
                    <><BookOpen size={16} /> View Submission</>
                  )}
                </button>
              </article>
            );
          })}
        </section>
      )}

      {/* Submission modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"  
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-7" style={{ padding:"20px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3" style={{ padding:"20px" }}>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
                  Assignment Submission
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                  {selected.title}
                </h2>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close dialog"
                className="rounded-xl bg-slate-100 p-2 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
              >
                <X size={19} />
              </button>
            </div>

            <p style={{ padding:"5px" }} className="mt-4 text-sm leading-6 text-slate-600">
              {selected.description}
            </p>

            <div className="mt-5 grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm sm:grid-cols-3" style={{ padding:"20px" }}>
              <div>
                <p className="text-xs text-slate-400">Course</p>
                <p className="mt-1 font-semibold text-slate-800">{selected.course}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Due Date</p>
                <p className="mt-1 font-semibold text-slate-800">{selected.dueDate}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Maximum Marks</p>
                <p className="mt-1 font-semibold text-slate-800">{selected.totalMarks}</p>
              </div>
            </div>

            <label className="mt-6 block text-sm font-bold text-slate-800">
              Your Assignment Answer
            </label>
            <textarea
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                setError("");
              }}
              rows={7}
              disabled={getStatus(selected.id) !== "Pending"}
              placeholder="Write your assignment answer here..."
              className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-800 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100 disabled:bg-slate-100"
            />

            <div className="mt-2 flex justify-between text-xs text-slate-400" style={{ padding:"20px" }}>
              <span>Minimum 20 characters required</span>
              <span>{answer.trim().length} characters</span>
            </div>

            {error && (
              <p style={{ padding:"20px" }} className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {getStatus(selected.id) === "Pending" ? (
              <button
                onClick={submitAssignment}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 active:scale-[0.99]"
              >
                <Send size={17} /> Submit Assignment
              </button>
            ) : (
              <p style={{ padding:"20px" }} className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-700">
                This assignment has already been submitted. Editing is disabled in this demo.
              </p>
            )}
          </div>
        </div>
      )}

      
    </div>
  );
}
