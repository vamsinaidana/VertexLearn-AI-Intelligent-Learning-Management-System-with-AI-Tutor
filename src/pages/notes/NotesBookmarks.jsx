import { useState } from "react";
import {
  NotebookPen, Bookmark, BookmarkCheck, Plus, Trash2,
  Search, BookOpen, Sparkles, CalendarDays, X,
  GraduationCap, CheckCircle2
} from "lucide-react";
import { courses } from "../../data/courses";

const NOTES_KEY = "lms-learning-notes";
const BOOKMARKS_KEY = "lms-course-bookmarks";
const ENROLL_KEY = "lms-enrolled-courses";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export default function NotesBookmarks() {
  const [notes, setNotes] = useState(() => readStorage(NOTES_KEY, []));
  const [bookmarks, setBookmarks] = useState(() => readStorage(BOOKMARKS_KEY, []));
  const [enrolledIds] = useState(() => readStorage(ENROLL_KEY, []));
  const [activeTab, setActiveTab] = useState("notes");
  const [selectedCourse, setSelectedCourse] = useState(
    String(enrolledIds[0] ?? courses[0]?.id ?? "")
  );
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("success");

  const enrolledCourses = courses.filter(course => enrolledIds.includes(course.id));
  const availableCourses = enrolledCourses.length ? enrolledCourses : courses;
  const bookmarkedCourses = courses.filter(course => bookmarks.includes(course.id));

  const filteredNotes = notes.filter(note => {
    const text = `${note.title} ${note.content} ${note.courseTitle}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  function showFeedback(message, type = "success") {
    setFeedback(message);
    setFeedbackType(type);
  }

  function addNote(event) {
    event.preventDefault();

    if (!selectedCourse || noteTitle.trim().length < 2 || noteContent.trim().length < 3) {
      showFeedback("Please enter a valid title and note content.", "error");
      return;
    }

    const course = courses.find(item => String(item.id) === selectedCourse);
    if (!course) {
      showFeedback("Please select a valid course.", "error");
      return;
    }

    const newNote = {
      id: Date.now(),
      courseId: course.id,
      courseTitle: course.title,
      title: noteTitle.trim(),
      content: noteContent.trim(),
      createdAt: new Date().toISOString()
    };

    const updated = [newNote, ...notes];
    setNotes(updated);
    localStorage.setItem(NOTES_KEY, JSON.stringify(updated));
    setNoteTitle("");
    setNoteContent("");
    showFeedback("Your learning note has been saved successfully!");
  }

  function deleteNote(id) {
    const updated = notes.filter(note => note.id !== id);
    setNotes(updated);
    localStorage.setItem(NOTES_KEY, JSON.stringify(updated));
    showFeedback("Note deleted successfully.");
  }

  function toggleBookmark(courseId) {
    const updated = bookmarks.includes(courseId)
      ? bookmarks.filter(id => id !== courseId)
      : [...bookmarks, courseId];

    setBookmarks(updated);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
  }

  return (
    <div className="space-y-7 animate-[pageEnter_.45s_ease-out]">

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#111827] via-[#25204a] to-[#5b21b6] p-6 text-white shadow-xl sm:p-8" style={{ marginBottom:"20px" }}>
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 h-48 w-48 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-violet-200" style={{ padding:"20px",marginBottom:"10px" }}>
            <Sparkles size={14} /> PERSONAL LEARNING SPACE
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Notes & Bookmarks
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base" style={{ padding:"20px" }}>
            Keep your knowledge organized. Save important concepts and access your favourite courses whenever you need them.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm" style={{ padding:"20px" }}>
              <NotebookPen size={17} className="text-violet-300" />
              {notes.length} Saved Notes
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm" style={{ padding:"20px" }}>
              <BookmarkCheck size={17} className="text-violet-300" />
              {bookmarks.length} Bookmarks
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2" style={{ marginBottom:"20px" }}>
        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Saved Notes</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{notes.length}</p>
              <p className="mt-1 text-xs text-slate-400">Your personal knowledge library</p>
            </div>
            <div className="rounded-2xl bg-violet-100 p-4 text-violet-700">
              <NotebookPen size={25} />
            </div>
          </div>
        </div>

        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Bookmarked Courses</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{bookmarks.length}</p>
              <p className="mt-1 text-xs text-slate-400">Courses saved for quick access</p>
            </div>
            <div className="rounded-2xl bg-indigo-100 p-4 text-indigo-700">
              <BookmarkCheck size={25} />
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm" style={{ marginBottom:"20px" }}>
        <button style={{ padding:"20px" }}
          onClick={() => setActiveTab("notes")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
            activeTab === "notes"
              ? "bg-[#111827] text-white shadow-md"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <NotebookPen size={17} /> My Notes
          <span className={`rounded-full px-2 py-0.5 text-xs ${activeTab === "notes" ? "bg-white/15 text-white" : "bg-slate-100"}`}>
            {notes.length}
          </span>
        </button>

        <button style={{ padding:"20px" }}
          onClick={() => setActiveTab("bookmarks")}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
            activeTab === "bookmarks"
              ? "bg-[#111827] text-white shadow-md"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Bookmark size={17} /> Bookmarks
          <span className={`rounded-full px-2 py-0.5 text-xs ${activeTab === "bookmarks" ? "bg-white/15 text-white" : "bg-slate-100"}`}>
            {bookmarks.length}
          </span>
        </button>
      </section>

      {activeTab === "notes" && (
        <>
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" style={{ marginBottom:"20px" }}>
            <div className="mb-6 flex items-center gap-3" style={{ padding:"20px" }}>
              <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
                <Plus size={22} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Create a New Note</h2>
                <p className="mt-1 text-sm text-slate-500">Capture important concepts from your courses.</p>
              </div>
            </div>

            <form onSubmit={addNote} className="space-y-5" style={{ padding:"20px" }}>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700" >Select Course</label>
                <select
                  value={selectedCourse}
                  onChange={event => setSelectedCourse(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                >
                  {availableCourses.map(course => (
                    <option key={course.id} value={String(course.id)}>{course.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700" style={{ padding:"10px" }}>Note Title</label>
                <input
                  value={noteTitle}
                  onChange={event => setNoteTitle(event.target.value)}
                  maxLength={100}
                  placeholder="e.g. Important JavaScript concepts"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                />
                <p className="mt-1 text-right text-xs text-slate-400">{noteTitle.length}/100</p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Your Learning Notes</label>
                <textarea
                  value={noteContent}
                  onChange={event => setNoteContent(event.target.value)}
                  maxLength={3000}
                  rows={5}
                  placeholder="Write down important concepts, examples, and things you learned..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                />
                <p className="mt-1 text-right text-xs text-slate-400">{noteContent.length}/3000 characters</p>
              </div>

              {feedback && (
                <div style={{padding:"10px",marginBottom:"10px"}}  role="status" className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
                  feedbackType === "error" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"
                }`}>
                  {feedbackType === "error" ? <X size={17} /> : <CheckCircle2 size={17} />}
                  {feedback}
                </div>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition-all hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-xl sm:w-auto"
              >
                <Plus size={18} /> Save Learning Note
              </button>
            </form>
          </section>

          <section>
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center" style={{ marginBottom:"20px" }}>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Your Saved Notes</h2>
                <p className="mt-1 text-sm text-slate-500">Review and manage your learning notes.</p>
              </div>
              <div className="relative w-full sm:w-72">
                 <input
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  placeholder="Search your notes..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                />
              </div>
            </div>

            {filteredNotes.length === 0 ? (
              <EmptyState
                icon={NotebookPen}
                title={search ? "No matching notes" : "Your notes library is empty"}
                message={search ? "Try another search keyword." : "Create your first learning note using the form above."}
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredNotes.map(note => (
                  <article key={note.id} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700">
                          <BookOpen size={12} /> {note.courseTitle}
                        </span>
                        <h3 className="mt-3 break-words text-base font-bold text-slate-900">{note.title}</h3>
                      </div>
                      <button
                        onClick={() => deleteNote(note.id)}
                        aria-label={`Delete ${note.title}`}
                        className="shrink-0 rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <p style={{padding:"10px"}} className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">{note.content}</p>
                    <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-400">
                      <CalendarDays size={14} />
                      {new Date(note.createdAt).toLocaleString()}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {activeTab === "bookmarks" && (
        <section style={{ marginTop:"20px" }}>
          <div className="mb-5" style={{ padding:"10px" }}>
            <h2 className="text-xl font-bold text-slate-900">Your Bookmarked Courses</h2>
            <p className="mt-1 text-sm text-slate-500" style={{ padding:"10px" }}>Keep your favourite learning resources within reach.</p>
          </div>

          {courses.length === 0 ? (
            <EmptyState icon={BookOpen} title="No courses available" message="Courses will appear here when available." />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {courses.map(course => {
                const isBookmarked = bookmarks.includes(course.id);
                return (
                  <article key={course.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl">
                    <div className="relative flex h-32 items-center justify-center bg-gradient-to-br from-[#111827] via-[#29204d] to-violet-700">
                      <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
                      <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur-sm">
                        <GraduationCap size={30} />
                      </div>
                      <button
                        onClick={() => toggleBookmark(course.id)}
                        aria-label={`${isBookmarked ? "Remove" : "Add"} ${course.title} bookmark`}
                        className={`absolute right-4 top-4 rounded-xl p-2.5 transition ${
                          isBookmarked ? "bg-white text-violet-700" : "bg-white/15 text-white hover:bg-white hover:text-violet-700"
                        }`}
                      >
                        {isBookmarked ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
                      </button>
                    </div>

                    <div className="p-5">
                      <div className="flex flex-wrap gap-2" style={{ padding:"10px" }}>
                        <span style={{ padding:"10px" }} className="rounded-lg bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700">{course.category}</span>
                        <span style={{ padding:"10px" }} className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{course.level}</span>
                      </div>
                      <h3   className="mt-3 font-bold leading-6 text-slate-900">{course.title}</h3>
                      <p style={{ padding:"10px" }} className="mt-2 text-sm text-slate-500">By {course.instructor}</p>
                      <button
                        onClick={() => toggleBookmark(course.id)}
                        className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                          isBookmarked
                            ? "border border-violet-200 bg-violet-50 text-violet-700 hover:bg-red-50 hover:text-red-600"
                            : "bg-violet-600 text-white hover:bg-violet-700"
                        }`}
                      >
                        {isBookmarked ? <><BookmarkCheck size={17} /> Remove Bookmark</> : <><Bookmark size={17} /> Add to Bookmarks</>}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {bookmarkedCourses.length === 0 && courses.length > 0 && (
            <p style={{ padding:"20px" }} className="mt-5 text-center text-sm text-slate-500">You have not bookmarked any courses yet. Select a bookmark icon to save a course.</p>
          )}
        </section>
      )}
    </div>
  );
}

function EmptyState({ icon: Icon, title, message }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-500">
        <Icon size={30} />
      </div>
      <h3 className="mt-4 font-bold text-slate-800">{title}</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">{message}</p>
    </div>
  );
}
