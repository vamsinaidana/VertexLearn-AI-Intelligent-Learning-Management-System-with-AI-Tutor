import { useMemo, useState } from "react";
import {
  Award, Download, LockKeyhole, Trophy, Medal, BookOpen,
  Star, GraduationCap, Sparkles, ShieldCheck
} from "lucide-react";
import { jsPDF } from "jspdf";
import { courses } from "../../data/courses";

const ENROLL_KEY = "lms-enrolled-courses";
const PROGRESS_KEY = "lms-course-progress";
const QUIZ_KEY = "lms-quiz-attempts";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export default function Certificates() {
  const [enrolledIds] = useState(() => readStorage(ENROLL_KEY, []));
  const [progress] = useState(() => readStorage(PROGRESS_KEY, {}));
  const [attempts] = useState(() => readStorage(QUIZ_KEY, []));

  const enrolledCourses = courses.filter((course) =>
    enrolledIds.includes(course.id)
  );

  const completedCourses = enrolledCourses.filter(
    (course) => Number(progress[course.id] || 0) >= 100
  );

  const averageScore = useMemo(() => {
    if (!attempts.length) return 0;

    const totalPercentage = attempts.reduce((sum, attempt) => {
      const total = Number(attempt.total || 0);
      const score = Number(attempt.score || 0);
      return sum + (total > 0 ? (score / total) * 100 : 0);
    }, 0);

    return Math.round(totalPercentage / attempts.length);
  }, [attempts]);

  const badges = [
    {
      title: "First Step",
      description: "Completed your first quiz attempt.",
      icon: Star,
      unlocked: attempts.length >= 1,
      color: "from-amber-400 to-orange-500",
    },
    {
      title: "Perfect Score",
      description: "Achieved 100% in a quiz.",
      icon: Trophy,
      unlocked: attempts.some(
        (attempt) =>
          Number(attempt.total) > 0 &&
          Number(attempt.score) === Number(attempt.total)
      ),
      color: "from-violet-500 to-purple-700",
    },
    {
      title: "Quiz Explorer",
      description: "Attempted three or more quizzes.",
      icon: Medal,
      unlocked: attempts.length >= 3,
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "Course Graduate",
      description: "Completed a course with 100% progress.",
      icon: GraduationCap,
      unlocked: completedCourses.length >= 1,
      color: "from-emerald-400 to-teal-600",
    },
  ];

  function downloadCertificate(course) {
    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    doc.setFillColor(248, 247, 255);
    doc.rect(0, 0, 297, 210, "F");

    doc.setDrawColor(124, 58, 237);
    doc.setLineWidth(2);
    doc.rect(10, 10, 277, 190);

    doc.setDrawColor(196, 181, 253);
    doc.setLineWidth(0.5);
    doc.rect(15, 15, 267, 180);

    doc.setTextColor(109, 40, 217);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("VERTEXON LEARNING TECHNOLOGIES", 148.5, 42, {
      align: "center",
    });

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(30);
    doc.text("CERTIFICATE OF COMPLETION", 148.5, 72, {
      align: "center",
    });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);
    doc.text("This certificate is proudly presented to", 148.5, 96, {
      align: "center",
    });

    doc.setFont("helvetica", "bold");
    doc.setTextColor(109, 40, 217);
    doc.setFontSize(25);
    doc.text("Vamsi Naidana", 148.5, 116, { align: "center" });

    doc.setTextColor(51, 65, 85);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);
    doc.text("For successfully completing the course", 148.5, 134, {
      align: "center",
    });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text(course.title, 148.5, 148, {
      align: "center",
      maxWidth: 230,
    });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(
      `Completion Date: ${new Date().toLocaleDateString()}`,
      148.5,
      169,
      { align: "center" }
    );

    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(
      "Frontend demo certificate - not an official accreditation",
      148.5,
      185,
      { align: "center" }
    );

    doc.save(`${course.title.replace(/[^a-z0-9]/gi, "-")}-certificate.pdf`);
  }

  const stats = [
    { icon: BookOpen, label: "Enrolled Courses", value: enrolledCourses.length },
    { icon: Award, label: "Certificates Earned", value: completedCourses.length },
    { icon: Trophy, label: "Badges Unlocked", value: badges.filter((b) => b.unlocked).length },
    { icon: Star, label: "Quiz Average", value: `${averageScore}%` },
  ];

  return (
    <div className="space-y-8 pb-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#111827] via-[#25204b] to-[#5b21b6] p-7 text-white shadow-xl sm:p-9" style={{ marginBottom: "20px" }}>
        <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />
        <div className="absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-100" style={{ padding: "10px", marginBottom: "5px" }} >
            <Sparkles size={14} /> YOUR LEARNING JOURNEY
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Certificates & Achievements
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base" style={{ marginBottom: "5px" }}>
            Every milestone matters. Celebrate your progress, unlock achievements,
            and showcase the skills you have developed.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 font-semibold" style={{ padding: "10px" }} >
              <Award size={17} /> {completedCourses.length} Certificates
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 font-semibold text-violet-100" style={{ padding: "10px" }} >
              <Trophy size={17} /> {badges.filter((b) => b.unlocked).length}/4 Badges
            </span>
          </div>
        </div>

        <div className="absolute bottom-5 right-8 hidden opacity-20 md:block">
          <Award size={150} strokeWidth={1} />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-violet-50 p-3 text-violet-700 transition group-hover:bg-violet-100">
                <Icon size={21} />
              </div>
              <Sparkles size={16} className="text-slate-300" />
            </div>
            <p className="mt-4 text-2xl font-bold text-slate-900">{value}</p>
            <p className="mt-1 text-sm font-medium text-slate-500">{label}</p>
          </div>
        ))}
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-violet-600" style={{ paddingTop: "10px" }}>
              Your achievements
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900" style={{ padding:"10px" }}>
              My Certificates
            </h2>
            <p className="mt-1 text-sm text-slate-500"  style={{ paddingBottom:"10px"  }}>
              Complete a course to unlock and download your certificate.
            </p>
          </div>
          <span style={{ padding:"10px" }} className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
            {completedCourses.length} Earned
          </span>
        </div>

        {completedCourses.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center shadow-sm" style={{ padding: "30px",marginTop:"20px" }}>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-500">
              <LockKeyhole size={30} />
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900">
              Your first certificate is waiting!
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Complete any enrolled course with 100% progress. Your certificate
              will appear here automatically.
            </p>
            <div className="mx-auto mt-6 max-w-xs rounded-full bg-slate-100 p-1">
              <div className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" style={{ width: "0%",marginTop:"10px" }} />
            </div>
            <p className="mt-3 text-xs font-medium text-slate-400">
              Keep learning. Your achievement is ahead!
            </p>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {completedCourses.map((course) => (
              <div
                key={course.id}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl"
              >
                <div className="relative isolate overflow-hidden bg-gradient-to-br from-[#111827] via-[#30215d] to-[#6d28d9] text-white" style={{ padding: "clamp(28px, 5vw, 56px) clamp(22px, 4vw, 48px)" }}>
                  <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
                  <div className="pointer-events-none absolute -right-5 top-10 text-white/[0.08]">
                    <Award size={120} strokeWidth={1} />
                  </div>

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-inner">
                      <GraduationCap size={30} />
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/15 px-4 py-2 text-xs font-bold tracking-wide text-emerald-200">
                      <ShieldCheck size={15} /> COMPLETED
                    </span>
                  </div>

                  <div className="relative z-10 mt-10 max-w-xl">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-200">
                      Vertexon Learning Technologies
                    </p>
                    <h3 className="mt-5 break-words text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                      {course.title}
                    </h3>
                    <p className="mt-4 text-sm font-medium leading-relaxed text-slate-300">
                      {course.category} <span className="px-1.5 text-violet-300">·</span> {course.level}
                    </p>
                    <div className="mt-5 h-1 w-16 rounded-full bg-violet-300/80" />
                  </div>
                </div>

                <div className="space-y-7 bg-white px-8 py-8 sm:px-12 sm:py-10"  style={{ padding:"10px"}}>
                  <div className="space-y-3 px-4 sm:px-6">
                    <div className="flex items-center justify-between gap-4 ">
                      <span className="text-base font-semibold text-slate-600" style={{ paddingLeft: "10px"  }}>Course progress</span>
                      <span className="text-lg font-extrabold text-emerald-600">100%</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100" style={{ marginBottom:"10px"}}   >
                      <div  className="h-full w-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-500" />
                    </div>
                  </div>

                  <div className="mx-2 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-6 sm:mx-3 sm:p-8" style={{ padding:"10px"}}>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wide text-slate-500"  style={{ paddingLeft: "10px"  }}>
                        Certificate recipient
                      </p>
                      <p className="mt-2 text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl" style={{ paddingLeft: "10px"  }}>
                        Vamsi Naidana
                      </p>
                    </div>

                    <button
                      onClick={() => downloadCertificate(course)}
                      
                      className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-violet-600 px-6 py-4 text-base font-bold text-white shadow-md shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-700 active:translate-y-0" 
                    >
                      <Download size={20} /> Download PDF
                    </button>
                  </div>

                  <p  style={{ paddingLeft: "10px",paddingBottom:"10px"  }} className="mx-2 border-t border-slate-100 px-4 pt-5 text-sm leading-relaxed text-slate-500 sm:mx-3 sm:px-6">
                    Demo certificate · Not an official accreditation
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-600"  style={{ paddingTop: "10px" }}>
            Learning milestones
          </p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            Achievement Badges
          </h2>
          <p style={{ padding:"10px" }} className="mt-1 text-sm text-slate-500">
            Earn badges by reaching different learning milestones.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {badges.map((badge) => {
            const Icon = badge.icon;

            return (
              <div
                key={badge.title}
                className={`group relative overflow-hidden rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  badge.unlocked
                    ? "border-violet-200 bg-white shadow-sm"
                    : "border-slate-200 bg-slate-50/80"
                }`}
              >
                {badge.unlocked && (
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-100/70 blur-2xl" />
                )}
                <div className="relative" style={{ padding:"20px" }}>
                  <div className={`inline-flex rounded-2xl bg-gradient-to-br ${badge.unlocked ? badge.color : "from-slate-300 to-slate-400"} p-3.5 text-white shadow-md`} style={{ padding:"10px" }}>
                    <Icon size={27} />
                  </div>
                  <h3 style={{ padding:"10px" }} className="mt-5 font-bold text-slate-900">{badge.title}</h3>
                  <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">
                    {badge.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className={`text-xs font-extrabold tracking-wider ${badge.unlocked ? "text-emerald-600" : "text-slate-400"}`}>
                      {badge.unlocked ? "UNLOCKED" : "LOCKED"}
                    </span>
                    {badge.unlocked ? (
                      <ShieldCheck size={19} className="text-emerald-500" />
                    ) : (
                      <LockKeyhole size={17} className="text-slate-400" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}









