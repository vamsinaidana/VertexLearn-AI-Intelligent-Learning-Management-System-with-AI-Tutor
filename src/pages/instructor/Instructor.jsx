import { useEffect, useState } from "react";
import {
  BookOpen, Users, Plus, Pencil, Trash2,
  X, GraduationCap, LayoutDashboard, Save
} from "lucide-react";

const STORAGE_KEY = "lms-shared-courses";

const initialCourses = [
  {
    id: 1,
    title: "JavaScript for Beginners",
    description: "Learn JavaScript fundamentals, functions, arrays and objects.",
    category: "Programming",
    level: "Beginner",
    lessons: 12,
    students: 45,
    status: "Published",
  },
  {
    id: 2,
    title: "React Development",
    description: "Build modern user interfaces using React components and hooks.",
    category: "Web Development",
    level: "Intermediate",
    lessons: 18,
    students: 28,
    status: "Draft",
  },
];

const emptyForm = {
  title: "",
  description: "",
  category: "Programming",
  level: "Beginner",
  lessons: "10",
};

export default function Instructor() {
  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialCourses;
    } catch {
      return initialCourses;
    }
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [submissions, setSubmissions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lms-assignment-submissions")) || {};
    } catch {
      return {};
    }
  });

  const [reviewMarks, setReviewMarks] = useState({});
  const [reviewFeedback, setReviewFeedback] = useState({});


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
  }, [courses]);

  const totalStudents = courses.reduce(
    (total, course) => total + Number(course.students || 0), 0
  );

  const publishedCourses = courses.filter(
    (course) => course.status === "Published"
  ).length;

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  function updateField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function openCreateForm() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  }

  function openEditForm(course) {
    setEditingId(course.id);
    setForm({
      title: course.title,
      description: course.description,
      category: course.category,
      level: course.level,
      lessons: String(course.lessons),
    });
    setError("");
    setShowForm(true);
  }

  function saveCourse(event) {
    event.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      setError("Please enter a course title and description.");
      return;
    }

    const lessonCount = Number(form.lessons);

    if (!Number.isInteger(lessonCount) || lessonCount < 1 || lessonCount > 200) {
      setError("Lessons must be between 1 and 200.");
      return;
    }

    if (editingId !== null) {
      setCourses((previous) =>
        previous.map((course) =>
          course.id === editingId
            ? { ...course, ...form, lessons: lessonCount }
            : course
        )
      );
    } else {
      setCourses((previous) => [
        {
          id: Date.now(),
          ...form,
          lessons: lessonCount,
          students: 0,
          status: "Draft",
        },
        ...previous,
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  function deleteCourse(id) {
    if (window.confirm("Are you sure you want to delete this course?")) {
      setCourses((previous) => previous.filter((course) => course.id !== id));
    }
  }

  function toggleStatus(id) {
    setCourses((previous) =>
      previous.map((course) =>
        course.id === id
          ? {
              ...course,
              status: course.status === "Approved" ? "Draft" : course.status === "Pending" ? "Pending" : "Pending",
            }
          : course
      )
    );
  }

  const submittedAssignments = [
    {
      id: 1,
      title: "Build a Responsive Portfolio",
      course: "HTML & CSS Fundamentals",
      totalMarks: 100,
    },
    {
      id: 2,
      title: "JavaScript Interactive Calculator",
      course: "JavaScript for Beginners",
      totalMarks: 100,
    },
    {
      id: 3,
      title: "React Task Manager",
      course: "React Development",
      totalMarks: 100,
    },
  ].filter((assignment) => submissions[assignment.id]?.status === "Submitted");

  function saveReview(id, totalMarks) {
    const marks = Number(reviewMarks[id]);

    if (
      reviewMarks[id] === undefined ||
      reviewMarks[id] === "" ||
      !Number.isFinite(marks) ||
      marks < 0 ||
      marks > totalMarks
    ) {
      alert("Enter valid marks between 0 and " + totalMarks);
      return;
    }

    const updated = {
      ...submissions,
      [id]: {
        ...submissions[id],
        status: "Reviewed",
        marks,
        feedback: reviewFeedback[id]?.trim() || "",
        reviewedAt: new Date().toISOString(),
      },
    };

    localStorage.setItem("lms-assignment-submissions", JSON.stringify(updated));
    setSubmissions(updated);
    alert("Assignment reviewed successfully!");
  }
  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

  const primaryButton =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700";

  return (
    <div className="space-y-7 pb-10" >
      <div className="flex flex-wrap items-center justify-between gap-4" style={{ padding: "10px" }}>
        <div>
          <p className="text-sm font-semibold text-violet-600">INSTRUCTOR WORKSPACE</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Instructor Panel</h1>
          <p className="mt-2 text-slate-500">
            Create and manage your learning courses.
          </p>
        </div>

        <button onClick={openCreateForm} className={primaryButton}>
          <Plus size={18} /> Create Course
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Courses", value: courses.length, icon: BookOpen },
          { label: "Published Courses", value: publishedCourses, icon: LayoutDashboard },
          { label: "Total Students", value: totalStudents, icon: Users },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Icon size={22} />
              </div>
              <p className="mt-4 text-3xl font-bold text-slate-900">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4"  style={{ marginTop:"20px",marginBottom:"20px" }}>
        <h2 className="text-xl font-bold text-slate-900">My Courses</h2>
        <div className="relative w-full sm:max-w-xs">
           <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search courses..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"  style={{ marginBottom:"20px" }}>
          <BookOpen className="mx-auto text-slate-400" size={36} />
          <h3 className="mt-3 font-bold text-slate-800">No courses found</h3>
          <p className="mt-1 text-sm text-slate-500">Try another search or create a course.</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <div key={course.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                  {course.category}
                </span>
                <span className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                  course.status === "Published"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}>
                  {course.status}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">{course.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{course.description}</p>

              <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-500">
                <span className="flex items-center gap-1"><GraduationCap size={16} /> {course.level}</span>
                <span className="flex items-center gap-1"><BookOpen size={16} /> {course.lessons} lessons</span>
                <span className="flex items-center gap-1"><Users size={16} /> {course.students} students</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4" style={{ padding: "10px" }}>
                <button onClick={() => openEditForm(course)} className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  <Pencil size={15} /> Edit
                </button>
                <button onClick={() => toggleStatus(course.id)} className="flex-1 rounded-lg border border-violet-200 px-3 py-2 text-sm font-semibold text-violet-700 hover:bg-violet-50">
                  {course.status === "Approved" ? "Unpublish" : course.status === "Pending" ? "Pending Review" : "Submit for Approval"}
                </button>
                <button onClick={() => deleteCourse(course.id)} aria-label={`Delete ${course.title}`} className="rounded-lg border border-red-100 p-2 text-red-500 hover:bg-red-50">
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" style={{ marginTop:"20px"}}>
        <div style={{ padding: "10px" }}>
          <p className="text-sm font-semibold text-violet-600">STUDENT SUBMISSIONS</p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">Assignment Reviews</h2>
          <p className="mt-1 text-sm text-slate-500">
            Review submitted assignments, award marks and provide feedback.
          </p>
        </div>

        {submittedAssignments.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center" style={{ padding: "20px" }}>
            <p className="font-semibold text-slate-700">No pending submissions</p>
            <p className="mt-1 text-sm text-slate-500">
              Student submissions will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-4" >
            {submittedAssignments.map((assignment) => {
              const submission = submissions[assignment.id];

              return (
                <div key={assignment.id} className="rounded-xl border border-slate-200 p-4" style={{ padding: "20px" }}>
                  <div className="flex flex-wrap items-start justify-between gap-2" style={{ padding:"10px" }}>
                    <div style={{ padding: "5px" }}>
                      <h3 className="font-bold text-slate-900">{assignment.title}</h3>
                      <p className="mt-1 text-sm text-violet-600">{assignment.course}</p>
                    </div>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700" style={{ padding:"10px" }}>
                      Submitted
                    </span>
                  </div>

                  <div className="mt-4 rounded-lg bg-slate-50 p-4" style={{ padding:"10px" }}>
                    <p className="text-xs font-semibold uppercase text-slate-500">Student Answer</p>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                      {submission.answer}
                    </p>
                  </div>

                  <p className="mt-3 text-xs text-slate-400">
                    Submitted: {submission.submittedAt
                      ? new Date(submission.submittedAt).toLocaleString()
                      : "Date unavailable"}
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="text-sm font-semibold text-slate-700" style={{ padding:"20px" }}>
                        Marks (out of {assignment.totalMarks})
                      </label>
                      <input 
                        type="number"
                        min="0"
                        max={assignment.totalMarks}
                        value={reviewMarks[assignment.id] ?? ""}
                        onChange={(event) =>
                          setReviewMarks((previous) => ({
                            ...previous,
                            [assignment.id]: event.target.value,
                          }))
                        }
                        placeholder="Enter marks"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-slate-700">Feedback</label>
                      <input
                        value={reviewFeedback[assignment.id] ?? ""}
                        onChange={(event) =>
                          setReviewFeedback((previous) => ({
                            ...previous,
                            [assignment.id]: event.target.value,
                          }))
                        }
                        placeholder="Write feedback"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <button style={{ marginTop: "10px",padding: "10px" }}
                    onClick={() => saveReview(assignment.id, assignment.totalMarks)}
                    className={`${primaryButton} mt-4`}
                  >
                    <Save size={16} /> Save Review
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4" >
          <div className="my-auto w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8" style={{ padding: "20px" }}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingId !== null ? "Edit Course" : "Create New Course"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">Enter course information.</p>
              </div>
              <button onClick={() => setShowForm(false)} aria-label="Close form" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveCourse} className="mt-6 space-y-4" style={{ padding: "5px" }}>
              <div>
                <label className="text-sm font-semibold text-slate-700">Course Title *</label>
                <input name="title" value={form.title} onChange={updateField} maxLength={100} required placeholder="e.g. Complete JavaScript Course" className={inputClass} />
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">Description *</label>
                <textarea name="description" value={form.description} onChange={updateField} rows={3} maxLength={500} required placeholder="What will students learn?" className={inputClass} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">Category</label>
                  <select name="category" value={form.category} onChange={updateField} className={inputClass}>
                    <option>Programming</option>
                    <option>Web Development</option>
                    <option>Data Science</option>
                    <option>Design</option>
                    <option>Business</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-700">Difficulty Level</label>
                  <select name="level" value={form.level} onChange={updateField} className={inputClass}>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-slate-700">Number of Lessons</label>
                <input type="number" name="lessons" value={form.lessons} onChange={updateField} min="1" max="200" required className={inputClass} />
              </div>

              {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}

              <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5" style={{ padding: "20px" }}>
                <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700">
                  Cancel
                </button>
                <button type="submit" className={primaryButton}>
                  <Save size={17} /> {editingId !== null ? "Save Changes" : "Create Course"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}



