import { useEffect, useState } from "react";
import {
  Users,
  BookOpen,
  GraduationCap,
  Search,
  Trash2,
  ShieldCheck,
  CheckCircle,
  XCircle,
} from "lucide-react";

const initialUsers = [
  { id: 1, name: "Vamsi Naidana", email: "vamsi@example.com", role: "Student", status: "Active" },
  { id: 2, name: "Rahul Kumar", email: "rahul@example.com", role: "Instructor", status: "Active" },
  { id: 3, name: "Priya Sharma", email: "priya@example.com", role: "Student", status: "Active" },
  { id: 4, name: "Anil Kumar", email: "anil@example.com", role: "Instructor", status: "Active" },
];

const initialCourses = [
  { id: 1, title: "JavaScript for Beginners", instructor: "Rahul Kumar", status: "Pending" },
  { id: 2, title: "React Development", instructor: "Anil Kumar", status: "Approved" },
  { id: 3, title: "HTML & CSS Masterclass", instructor: "Rahul Kumar", status: "Pending" },
];

export default function AdminPanel() {
  const [users, setUsers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lms-admin-users")) || initialUsers;
    } catch {
      return initialUsers;
    }
  });

  const [courses, setCourses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("lms-shared-courses")) || initialCourses;
    } catch {
      return initialCourses;
    }
  });

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("users");

  useEffect(() => {
    localStorage.setItem("lms-admin-users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("lms-shared-courses", JSON.stringify(courses));
  }, [courses]);

  const updateRole = (id, role) => {
    setUsers((current) =>
      current.map((user) => user.id === id ? { ...user, role } : user)
    );
  };

  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers((current) => current.filter((user) => user.id !== id));
    }
  };

  const updateCourseStatus = (id, status) => {
    setCourses((current) =>
      current.map((course) => course.id === id ? { ...course, status } : course)
    );
  };

  const deleteCourse = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      setCourses((current) => current.filter((course) => course.id !== id));
    }
  };

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role}`.toLowerCase().includes(search.toLowerCase())
  );

  const filteredCourses = courses.filter((course) =>
    `${course.title} ${course.instructor} ${course.status}`.toLowerCase().includes(search.toLowerCase())
  );

  const stats = [
    { label: "Total Users", value: users.length, icon: Users },
    { label: "Students", value: users.filter((user) => user.role === "Student").length, icon: GraduationCap },
    { label: "Instructors", value: users.filter((user) => user.role === "Instructor").length, icon: ShieldCheck },
    { label: "Total Courses", value: courses.length, icon: BookOpen },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">Administration</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Admin Panel</h1>
        <p className="mt-2 text-slate-500" style={{ padding:"20px" }}>Manage platform users and review courses.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" style={{ marginBottom:"20px" }}>
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{label}</p>
              <Icon className="text-violet-600" size={22} />
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3" style={{ marginBottom:"20px" }}>
        <button
          onClick={() => { setActiveTab("users"); setSearch(""); }}
          className={`rounded-xl px-5 py-3 text-sm font-semibold ${activeTab === "users" ? "bg-violet-600 text-white" : "border border-slate-200 bg-white text-slate-600"}`}
        >
          User Management
        </button>
        <button
          onClick={() => { setActiveTab("courses"); setSearch(""); }}
          className={`rounded-xl px-5 py-3 text-sm font-semibold ${activeTab === "courses" ? "bg-violet-600 text-white" : "border border-slate-200 bg-white text-slate-600"}`}
        >
          Course Approval
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {activeTab === "users" ? "Platform Users" : "Course Reviews"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {activeTab === "users" ? "Manage user accounts and roles." : "Approve or reject submitted courses."}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2" style={{ padding:"10px" }}>
            <Search size={18} className="text-slate-400"  />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search..."
              className="w-full min-w-0 outline-none sm:w-52"
            />
          </div>
        </div>

        {activeTab === "users" ? (
          <div className="space-y-3" style={{ padding:"20px" }}>
            {filteredUsers.map((user) => (
              <div key={user.id} className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div style={{ padding:"20px" }}>
                  <p className="font-semibold text-slate-900">{user.name}</p>
                  <p className="text-sm text-slate-500">{user.email}</p>
                  <span className="mt-2 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700" style={{ padding:"10px" }}>{user.status}</span>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={user.role}
                    onChange={(event) => updateRole(user.id, event.target.value)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
                  >
                    <option>Student</option>
                    <option>Instructor</option>
                    <option>Admin</option>
                  </select>
                  <button onClick={() => deleteUser(user.id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50" aria-label={`Delete ${user.name}`}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
            {filteredUsers.length === 0 && <p className="py-8 text-center text-slate-500">No users found.</p>}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredCourses.map((course) => (
              <div key={course.id} className="flex flex-col gap-4 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{course.title}</p>
                  <p className="text-sm text-slate-500">Instructor: {course.instructor}</p>
                  <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium ${course.status === "Approved" ? "bg-emerald-50 text-emerald-700" : course.status === "Rejected" ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-700"}`}>
                    {course.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button onClick={() => updateCourseStatus(course.id, "Approved")} className="flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
                    <CheckCircle size={16} /> Approve
                  </button>
                  <button onClick={() => updateCourseStatus(course.id, "Rejected")} className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
                    <XCircle size={16} /> Reject
                  </button>
                  <button onClick={() => deleteCourse(course.id)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label={`Delete ${course.title}`}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
            {filteredCourses.length === 0 && <p className="py-8 text-center text-slate-500">No courses found.</p>}
          </div>
        )}
      </div>
     </div>
  );
}

