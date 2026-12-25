import { useMemo, useState } from "react";
import {
  Search, BookOpen, Clock3, Star, Users,
  CheckCircle2, SlidersHorizontal, GraduationCap,
  Sparkles, RotateCcw, BookMarked
} from "lucide-react";
import { courses, categories } from "../../data/courses";

const STORAGE_KEY = "lms-enrolled-courses";

function getEnrolledCourses() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export default function CourseCatalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [level, setLevel] = useState("All Levels");
  const [enrolled, setEnrolled] = useState(getEnrolledCourses);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        `${course.title} ${course.instructor} ${course.category}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All Categories" || course.category === category;

      const matchesLevel =
        level === "All Levels" || course.level === level;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [search, category, level]);

  function handleEnroll(courseId) {
    const updated = [...new Set([...enrolled, courseId])];
    setEnrolled(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  function resetFilters() {
    setSearch("");
    setCategory("All Categories");
    setLevel("All Levels");
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-8">

      {/* Page heading */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end" style={{ marginBottom: "20px" }}>
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-violet-600">
            <Sparkles size={16} />
            Expand your knowledge
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Explore Courses<span className="text-violet-600">.</span>
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Discover new skills, learn from expert instructors and build your future.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-violet-100 bg-violet-50 px-4 py-3"  style={{ padding: "5px" }}>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-white">
            <GraduationCap size={23} />
          </div>
          <div  style={{ padding: "10px" }}>
            <p className="text-xs font-medium text-slate-500">Your learning</p>
            <p className="text-lg font-extrabold text-slate-900">
              {enrolled.length} <span className="text-sm font-semibold text-slate-500">Enrolled</span>
            </p>
          </div>
        </div>
      </section>

      {/* Highlight banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#111827] via-[#29205c] to-violet-700 p-6 text-white shadow-lg sm:p-8" style={{ marginBottom: "20px" }} >
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-1/3 h-32 w-32 rounded-full bg-indigo-400/20 blur-2xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100" style={{ padding: "5px",marginBottom: "10px" }}>
              <Sparkles size={14} /> Learning starts here
            </span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              Invest in your skills.
              <br />
              Build your future.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Explore our learning library and find the right course for your next step.
            </p>
          </div>

          <div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 sm:flex">
            <BookMarked size={54} className="text-violet-200" />
          </div>
        </div>
      </section>

      {/* Search and filters */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5" style={{ marginBottom: "20px" }}>
        <div className="mb-4 flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-violet-600" />
          <h2 className="font-bold text-slate-900" style={{ padding:"10px" }}>Find your course</h2>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search courses, instructors..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 lg:flex">
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3.5 text-sm text-slate-700 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 sm:px-4"
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <select
              value={level}
              onChange={(event) => setLevel(event.target.value)}
              className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3.5 text-sm text-slate-700 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 sm:px-4"
            >
              {["All Levels", "Beginner", "Intermediate", "Advanced"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <button
            onClick={resetFilters}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
      </section>

      {/* Course results */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3" style={{ marginBottom: "10px" }}>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Available Courses
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Showing {filteredCourses.length} of {courses.length} courses
            </p>
          </div>

          <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700" style={{ padding: "10px" }}>
            {filteredCourses.length} Results
          </span>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center" style={{ padding:"20px" }}>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
              <BookOpen size={30} />
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900">
              No courses found
            </h3>
            <p className="mt-2 text-sm text-slate-500" style={{ padding:"10px" }}>
              Try another search term or reset your filters.
            </p>
            <button
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course) => {
              const isEnrolled = enrolled.includes(course.id);

              return (
                <article
                  key={course.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/60"
                >
                  {/* Course visual */}
                  <div className={`relative flex h-44 items-center justify-center overflow-hidden ${course.color}`}>
                    <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full border border-white/20" />
                    <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full border border-white/20" />

                    <span className="relative text-6xl font-extrabold text-white drop-shadow-lg transition duration-300 group-hover:scale-110">
                      {course.icon}
                    </span>

                    <span className="absolute bottom-3 left-4 rounded-lg border border-white/20 bg-black/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm" style={{ padding: "5px" }}>
                      {course.level}
                    </span>

                    {isEnrolled && (
                      <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-emerald-700 shadow-sm">
                        <CheckCircle2 size={13} /> Enrolled
                      </span>
                    )}
                  </div>

                  {/* Course details */}
                  <div className="p-5" style={{ padding:"10px" }}>
                    <span className="inline-flex rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700" style={{ padding:"10px" }}>
                      {course.category}
                    </span>

                    <h3 className="mt-3 min-h-12 text-lg font-extrabold leading-6 text-slate-900 transition group-hover:text-violet-700">
                      {course.title}
                    </h3>

                    <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">
                      {course.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                        <GraduationCap size={16} />
                      </div>
                      <span className="truncate font-medium">{course.instructor}</span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                      <span className="flex items-center gap-1">
                        <Star size={14} className="fill-amber-400 text-amber-400" />
                        {course.rating}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users size={14} />
                        {course.students.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock3 size={14} />
                        {course.duration}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="text-lg font-extrabold text-slate-900">
                        {course.price}
                      </span>

                      <button
                        onClick={() => handleEnroll(course.id)}
                        disabled={isEnrolled}
                        className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                          isEnrolled
                            ? "cursor-default bg-emerald-50 text-emerald-700"
                            : "bg-violet-600 text-white shadow-md shadow-violet-200 hover:bg-violet-700 active:scale-95"
                        }`}
                      >
                        {isEnrolled ? (
                          <>
                            <CheckCircle2 size={16} />
                            Enrolled
                          </>
                        ) : (
                          <>
                            <BookOpen size={16} />
                            Enroll Now
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
