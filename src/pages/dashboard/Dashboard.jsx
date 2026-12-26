import { useState } from "react";
import {
  BookOpen, Trophy, TrendingUp, Play, CalendarDays,
  ArrowRight, Target, CheckCircle2, ClipboardList,
  Brain, GraduationCap, Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";
import { courses as allCourses } from "../../data/courses";

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export default function Dashboard() {
  const enrolledIds = readStorage("lms-enrolled-courses", []);
  const progressData = readStorage("lms-course-progress", {});
  const quizAttempts = readStorage("lms-quiz-attempts", []);
  const submissions = readStorage("lms-assignment-submissions", {});

  const enrolledCourses = allCourses.filter((course) =>
    enrolledIds.some((id) => String(id) === String(course.id))
  );

  const getProgress = (courseId) => {
    const value = Number(progressData[courseId] ?? progressData[String(courseId)] ?? 0);
    return Math.min(100, Math.max(0, value));
  };

  const completedCourses = enrolledCourses.filter(
    (course) => getProgress(course.id) >= 100
  ).length;

  const overallProgress = enrolledCourses.length
    ? Math.round(
        enrolledCourses.reduce((total, course) => total + getProgress(course.id), 0) /
        enrolledCourses.length
      )
    : 0;

  const totalCorrect = quizAttempts.reduce(
    (total, attempt) => total + Number(attempt.score || 0), 0
  );

  const totalQuestions = quizAttempts.reduce(
    (total, attempt) => total + Number(attempt.total || 0), 0
  );

  const quizAverage = totalQuestions
    ? Math.round((totalCorrect / totalQuestions) * 100)
    : 0;

  const submittedCount = Object.values(submissions).filter(
    (item) => item?.status === "Submitted" || item?.status === "Reviewed"
  ).length;

  const pendingCount = Object.values(submissions).filter(
    (item) => item?.status === "Submitted"
  ).length;

  const stats = [
    {
      title: "Enrolled Courses",
      value: String(enrolledCourses.length).padStart(2, "0"),
      detail: "Your active courses",
      icon: BookOpen,
      iconStyle: "bg-violet-100 text-violet-700",
      accent: "from-violet-500 to-indigo-500",
    },
    {
      title: "Completed Courses",
      value: String(completedCourses).padStart(2, "0"),
      detail: "Courses at 100% progress",
      icon: Trophy,
      iconStyle: "bg-amber-100 text-amber-700",
      accent: "from-amber-400 to-orange-500",
    },
    {
      title: "Quiz Average",
      value: `${quizAverage}%`,
      detail: `${quizAttempts.length} quiz attempts`,
      icon: Brain,
      iconStyle: "bg-blue-100 text-blue-700",
      accent: "from-blue-500 to-cyan-500",
    },
    {
      title: "Overall Progress",
      value: `${overallProgress}%`,
      detail: "Across enrolled courses",
      icon: TrendingUp,
      iconStyle: "bg-emerald-100 text-emerald-700",
      accent: "from-emerald-500 to-teal-500",
    },
  ];

  const [today] = useState(() => new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }));

  const learningCourses = enrolledCourses
    .filter((course) => getProgress(course.id) < 100)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl space-y-8 pb-8">

      {/* Welcome Header */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center" style={{ marginBottom: "20px" }}>
        <div>
          <div className="mb-3 flex items-center gap-2" style={{ padding: "5px" }}>
            <span className="h-2 w-2 rounded-full bg-violet-600"></span>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">
              {today}
            </p>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Welcome back, Vamsi Naidana!
            <span className="ml-2 inline-block">👋</span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
            Keep learning, keep growing. Your next achievement is waiting.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-violet-100 bg-white px-4 py-3 shadow-sm">
          <div className="rounded-xl bg-violet-100 p-2.5 text-violet-700">
            <GraduationCap size={23} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">Learning Dashboard</p>
            <p className="text-xs text-slate-500">Your progress at a glance</p>
          </div>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4" style={{ marginBottom: "20px" }}>
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/60"
            >
              <div className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${stat.accent}`} />

              <div className="flex items-center justify-between">
                <div className={`rounded-2xl p-3 ${stat.iconStyle} transition-transform duration-300 group-hover:scale-110`}>
                  <Icon size={22} />
                </div>
                <div className="rounded-full bg-slate-50 p-2 text-slate-400 transition-colors group-hover:bg-violet-50 group-hover:text-violet-600">
                  <TrendingUp size={17} />
                </div>
              </div>

              <p className="mt-6 text-sm font-medium text-slate-500">
                {stat.title}
              </p>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
                {stat.value}
              </h2>
              <p className="mt-2 text-xs font-medium text-slate-400">
                {stat.detail}
              </p>
            </div>
          );
        })}
      </section>

      {/* Hero and Assignment Overview */}
      <section className="grid gap-6 xl:grid-cols-[1.65fr_1fr]" style={{ marginBottom: "20px" }}>

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#17152F] via-[#31206B] to-[#6541C8] p-7 text-white shadow-xl shadow-violet-200/60 sm:p-9">
          <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10 bg-white/5" />
          <div className="absolute -bottom-24 right-28 h-52 w-52 rounded-full bg-violet-400/10 blur-2xl" />

          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100" style={{ padding: "10px",marginBottom: "10px" }}>
              <Sparkles size={14} />
              YOUR LEARNING JOURNEY
            </div>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Every lesson brings you closer to your goals.
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-violet-100/80" style={{ marginBottom: "10px" }}>
              Stay consistent and make progress every day. Continue your courses
              and build new skills with your learning platform.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/learning"
                className="inline-flex items-center gap-2  border border-white/25 bg-white/10   rounded-xl  px-5 py-3 text-sm font-bold text-violet-800 shadow-lg transition-all duration-200 hover:-translate-y-1   hover:shadow-xl" style={{ padding: "10px" }}
              >
                Continue Learning <ArrowRight size={17} />
              </Link>

              <Link
                to="/ai-tutor"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-1 hover:bg-white/20"  style={{ padding: "10px" }}
              >
                <Brain size={17} /> Ask AI Tutor
              </Link>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg"  style={{ padding: "20px" }}>
          <div className="flex items-center justify-between"  style={{ padding: "5px" }}>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
                Your Tasks
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-slate-900"   >
                Assignment Overview
              </h2>
            </div>
            <div className="rounded-2xl bg-violet-100 p-3 text-violet-700">
              <Target size={23} />
            </div>
          </div>

          <div className="mt-7">
            <p className="text-4xl font-extrabold tracking-tight text-slate-900">
              {submittedCount}
            </p>
            <p className="mt-1 text-sm text-slate-500" style={{ padding: "5px" }}>
              Assignments submitted or reviewed
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between rounded-2xl border border-amber-100 bg-amber-50 p-4" style={{ padding: "10px",marginBottom: "10px" }}>
            <div>
              <p className="text-sm font-bold text-amber-900">Awaiting review</p>
              <p className="mt-1 text-xs text-amber-700">
                {pendingCount} submitted assignments
              </p>
            </div>
            <ClipboardList size={25} className="text-amber-600" />
          </div>

          <Link
            to="/assignments"
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-violet-700 transition-all hover:gap-3 hover:text-violet-900"
          >
            View Assignments <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Continue Learning */}
      <section style={{ marginBottom: "20px" }}>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
              PICK UP WHERE YOU LEFT OFF
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900" style={{ padding: "5px" }}>
              Continue Learning
            </h2>
            <p className="mt-1 text-sm text-slate-500" style={{ padding: "10px" }}>
              Your enrolled courses and current progress.
            </p>
          </div>

          <Link style={{ padding: "20px" }}
            to="/learning"
            className="inline-flex items-center gap-2 text-sm font-bold text-violet-700 transition-all hover:gap-3"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        {learningCourses.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-2 2xl:grid-cols-3">
            {learningCourses.map((course) => {
              const progress = getProgress(course.id);

              return (
                <article
                  key={course.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50"
                >
                  <div style={{ padding: "5px" }} className={`relative flex h-36 items-center justify-center ${course.color || "bg-violet-500"}`}>
                    <span className="text-6xl transition-transform duration-300 group-hover:scale-110">
                      {course.icon || "📘"}
                    </span>
                    <span className="absolute right-4 top-4 rounded-full border border-white/30 bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-700 shadow-sm" style={{ padding: "10px" }}>
                      In Progress
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-violet-700" style={{ padding: "10px" }}>
                      {course.category}
                    </p>

                    <h3 className="mt-2 min-h-12 text-base font-extrabold leading-6 text-slate-900">
                      {course.title}
                    </h3>

                    <p className="mt-2 text-xs text-slate-500">
                      By {course.instructor}
                    </p>

                    <div className="mt-6 flex items-center justify-between text-xs font-semibold" style={{ padding: "5px" }}>
                      <span className="text-slate-500">Course Progress</span>
                      <span className="text-violet-700">{progress}%</span>
                    </div>

                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 transition-all duration-700"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4" style={{ padding: "10px" }}>
                      <span className="text-xs font-medium text-slate-400">
                        {course.lessons} lessons
                      </span>

                      <Link
                        to="/learning"
                        className="inline-flex items-center gap-2 rounded-xl bg-violet-50 px-4 py-2.5 text-xs font-bold text-violet-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-600 hover:text-white"
                      >
                        <Play size={13} /> Resume
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-violet-200 bg-white p-10 text-center shadow-sm" style={{ padding: "30px" }}>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
              <BookOpen size={32} />
            </div>
            <h3 className="mt-5 text-lg font-extrabold text-slate-900">
              No enrolled courses yet
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Explore the course catalog and enroll in your first course.
            </p>
            <Link
              to="/courses"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-200 transition-all hover:-translate-y-1 hover:bg-violet-700" style={{padding:"10px",marginTop:"10px"}}
            >
              Explore Courses <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>

      {/* Learning Activity */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7" style={{ padding: "20px" }}>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-2.5 text-violet-700">
            <CalendarDays size={22} />
          </div>
          <div style={{ padding: "5px" }}>
            <h2 className="text-lg font-extrabold text-slate-900">
              Learning Activity Summary
            </h2>
            <p className="text-sm text-slate-500">
              Your current learning activity
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3"style={{ padding: "5px",marginBottom: "10px" }}>
          {[
            { label: "Quiz Attempts", value: quizAttempts.length, icon: Brain },
            { label: "Assignments Submitted", value: submittedCount, icon: ClipboardList },
            { label: "Courses Completed", value: completedCourses, icon: Trophy },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5 transition-all duration-200 hover:border-violet-200 hover:bg-violet-50/60"
              >
                <div className="flex items-center justify-between" style={{ padding: "20px" }} >
                  <p className="text-sm font-medium text-slate-500"  >{item.label}</p>
                  <Icon size={19} className="text-violet-600" />
                </div>
                <p className="mt-3 text-2xl font-extrabold text-slate-900" style={{ padding: "20px" }}>
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 text-sm leading-6 text-emerald-800" style={{ padding: "10px" }}>
          <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
          <span >
            {enrolledCourses.length
              ? "Your learning progress is updated from your saved course activity."
              : "Enroll in a course to start tracking your learning progress."}
          </span>
        </div>
      </section>
    </div>
  );
}


