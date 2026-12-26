import { useState } from "react";
import {
  BookOpen, Play, Clock3, CheckCircle2,
  GraduationCap, Sparkles,
  TrendingUp, RotateCcw, Trophy
} from "lucide-react";
import { courses } from "../../data/courses";

const ENROLL_KEY = "lms-enrolled-courses";
const PROGRESS_KEY = "lms-course-progress";

function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

export default function CoursePlayer() {
  const [enrolledIds] = useState(() => readStorage(ENROLL_KEY, []));
  const [progress, setProgress] = useState(() => readStorage(PROGRESS_KEY, {}));
  const [search, setSearch] = useState("");

  const enrolledCourses = courses.filter((course) =>
    enrolledIds.includes(course.id)
  );

  const filteredCourses = enrolledCourses.filter((course) =>
    `${course.title} ${course.category} ${course.instructor}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function updateProgress(courseId) {
    const current = progress[courseId] || 0;
    const updated = {
      ...progress,
      [courseId]: Math.min(current + 10, 100),
    };

    setProgress(updated);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(updated));
  }

  const completed = enrolledCourses.filter(
    (course) => (progress[course.id] || 0) >= 100
  ).length;

  const inProgress = enrolledCourses.length - completed;

  const totalProgress = enrolledCourses.length
    ? Math.round(
        enrolledCourses.reduce(
          (total, course) => total + (progress[course.id] || 0),
          0
        ) / enrolledCourses.length
      )
    : 0;

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-8">

      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-violet-600">
            <Sparkles size={16} />
            Your learning space
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            My Learning<span className="text-violet-600">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Keep learning, track your progress and achieve your goals one lesson at a time.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-violet-100 bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-700" style={{ padding: "10px" }}>
          <GraduationCap size={19} />
          Learning Dashboard
        </div>
      </section>

      {/* Progress hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#111827] via-[#29205c] to-violet-700 p-6 text-white shadow-lg sm:p-8" style={{ marginBottom: "20px" }}>
        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />
        <div className="relative grid gap-7 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100" style={{ padding: "5px",marginBottom: "10px" }}>
              <TrendingUp size={14} />
              Your learning journey
            </span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              Keep moving forward!
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-slate-300">
              Every completed lesson brings you closer to your learning goals.
              Stay consistent and keep growing.
            </p>
          </div>

          <div className="flex items-center gap-5 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm" style={{ padding: "10px" }}>
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15"  >
              <Trophy size={34} className="text-amber-300" />
            </div>
            <div>
              <p className="text-xs font-medium text-violet-100">Overall progress</p>
              <p className="mt-1 text-3xl font-extrabold">{totalProgress}%</p>
              <p className="mt-1 text-xs text-slate-300">Across enrolled courses</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" style={{ marginBottom: "20px" }}>
        <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <BookOpen size={22} />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">Enrolled Courses</p>
          <h2 className="mt-1 text-3xl font-extrabold text-slate-900">{enrolledCourses.length}</h2>
        </div>

        <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={22} />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">Completed Courses</p>
          <h2 className="mt-1 text-3xl font-extrabold text-slate-900">{completed}</h2>
        </div>

        <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Play size={22} />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">In Progress</p>
          <h2 className="mt-1 text-3xl font-extrabold text-slate-900">{inProgress}</h2>
        </div>

        <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <TrendingUp size={22} />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-500">Average Progress</p>
          <h2 className="mt-1 text-3xl font-extrabold text-slate-900">{totalProgress}%</h2>
        </div>
      </section>

      {/* Search */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5" style={{ marginBottom: "20px" }}>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-slate-900">Your Enrolled Courses</h2>
            <p className="mt-1 text-xs text-slate-500">
              Continue where you left off.
            </p>
          </div>

          <div className="relative w-full sm:max-w-sm">
             <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your courses..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
            />
          </div>
        </div>
      </section>

      {/* Course list */}
      {filteredCourses.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center" style={{ padding:"20px" }}>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
            <GraduationCap size={34} />
          </div>
          <h2 className="mt-5 text-lg font-bold text-slate-900"  >
            {enrolledCourses.length === 0
              ? "You haven't enrolled in any courses yet"
              : "No matching courses found"}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500" style={{ textAlign: "center"}}>
            {enrolledCourses.length === 0
              ? "Explore the Course Catalog and enroll in a course to start your learning journey."
              : "Try searching with a different course name, category or instructor."}
          </p>
          {enrolledCourses.length === 0 ? (
            <a  style={{ padding:"10px" }}
              href="/courses"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700" 
            >
              <BookOpen size={17} /> Explore Courses
            </a>
          ) : (
            <button
              onClick={() => setSearch("")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-violet-700"
            >
              <RotateCcw size={16} /> Clear Search
            </button>
          )}
        </div>
      ) : (
        <section className="grid gap-5 xl:grid-cols-2">
          {filteredCourses.map((course) => {
            const percentage = progress[course.id] || 0;
            const isCompleted = percentage >= 100;

            return (
              <article
                key={course.id}
                className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50"
              >
                <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center" style={{ padding: "5px" }}>
                  <div className={`relative flex h-28 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl sm:h-32 sm:w-32 ${course.color}`}>
                    <span className="text-5xl font-extrabold text-white drop-shadow-lg transition duration-300 group-hover:scale-110" style={{ padding: "5px" }}>
                      {course.icon}
                    </span>
                    {isCompleted && (
                      <span className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-emerald-600 shadow-sm" style={{ padding: "5px" }}>
                        <CheckCircle2 size={17} />
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-bold text-violet-700" style={{ padding: "5px" }}>
                        {course.category}
                      </span>
                      <span style={{ padding: "5px" }} className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        isCompleted
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-blue-50 text-blue-700"
                      }`}>
                        {isCompleted ? "Completed" : "Learning"}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-extrabold leading-6 text-slate-900 transition group-hover:text-violet-700" style={{ padding: "5px" }}>
                      {course.title}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500" style={{ padding: "5px" }}>
                      Instructor: {course.instructor}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-2 text-xs" style={{ padding: "5px" }}>
                      <span className="flex items-center gap-1.5 text-slate-500">
                        <Clock3 size={14} /> {course.duration}
                      </span>
                      <span className="font-bold text-slate-800">
                        {percentage}% completed
                      </span>
                    </div>

                    <div
                      className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100" 
                      role="progressbar"
                      aria-valuenow={percentage}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${course.title} progress`}
                    >
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isCompleted
                            ? "bg-emerald-500"
                            : "bg-gradient-to-r from-violet-600 to-indigo-500"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <div className="mt-4 flex justify-end" style={{ padding: "5px" }}>
                      <button
                        onClick={() => updateProgress(course.id)}
                        disabled={isCompleted}
                        className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                          isCompleted
                            ? "cursor-default bg-emerald-50 text-emerald-700"
                            : "bg-violet-600 text-white shadow-md shadow-violet-200 hover:bg-violet-700 active:scale-95"
                        }`}
                      >
                        {isCompleted ? (
                          <>
                            <CheckCircle2 size={16} /> Completed
                          </>
                        ) : (
                          <>
                            <Play size={16} /> Resume +10%
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
