import StudentLayout from "../layouts/StudentLayout";
import Home from "./../pages/student/Home";
import Lessons from "../pages/student/Lessons";
import LessonDetail from "../pages/student/LessonDetail";
import { Daily } from "../pages/student/Daily";
import Exams from "../pages/student/Exams";
import { TakeExam } from "./../pages/student/TakeExam";
import Mistakes from "../pages/student/Mistakes";
import Grades from "../pages/student/Grades";
import Attendance from "../pages/student/Attendance";
import Leaderboard from "../pages/student/Leaderboard";
import { Profile } from "../pages/student/Profile";
import Support from "../pages/student/Support";

export const StudentRoutes = [
  {
    path: "/student",
    element: <StudentLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "Lessons", element: <Lessons /> },
      { path: "Lessons/:lessonId", element: <LessonDetail /> },
      { path: "daily", element: <Daily /> },
      { path: "exams", element: <Exams /> },
      { path: "exams/:examId", element: <TakeExam /> },
      { path: "mistakes", element: <Mistakes /> },
      { path: "grades", element: <Grades /> },
      { path: "attendance", element: <Attendance /> },
      { path: "leaderboard", element: <Leaderboard /> },
      { path: "profile", element: <Profile /> },
      { path: "support", element: <Support /> },
    ],
  },
];
