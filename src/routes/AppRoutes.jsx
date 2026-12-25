import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/dashboard/Dashboard";
import CourseCatalog from "../pages/course-catalog/CourseCatalog";
import CoursePlayer from "../pages/course-player/CoursePlayer";
import Quizzes from "../pages/quizzes/Quizzes";
import Assignments from "../pages/assignments/Assignments";
import Certificates from "../pages/certificates/Certificates";
import Notifications from "../pages/notifications/Notifications";
import NotesBookmarks from "../pages/notes/NotesBookmarks";
import AITutor from "../pages/ai-tutor/AITutor";
import AdminPanel from "../pages/admin-panel/AdminPanel";
import Instructor from "../pages/instructor/Instructor";
import Login from "../pages/auth/Login";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<CourseCatalog />} />
          <Route path="/learning" element={<CoursePlayer />} />
          <Route path="/ai-tutor" element={<AITutor />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/notes" element={<NotesBookmarks />} />
          <Route path="/instructor" element={<Instructor />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}




