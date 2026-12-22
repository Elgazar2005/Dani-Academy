import StaffLayout from "../layouts/StaffLayout";
import Dashboard from "../pages/staff/Dashboard";
import Scan from "../pages/staff/Scan";
import Students from "../pages/staff/Students";
import StudentDetail from "../pages/staff/StudentDetail";
import Centers from "../pages/staff/Centers";
import Sessions from "../pages/staff/Sessions";
import Content from "../pages/staff/Content";
import Questions from "../pages/staff/Questions";
import Exams from "../pages/student/Exams";
import Codes from "../pages/staff/Codes";
import Verify from "../pages/staff/Verify";
import Announcements from "../pages/staff/Announcements";
import Tickets from "../pages/staff/Tickets";

export const staffRoutes = [
  {
    path: "/staff",
    element: <StaffLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      { path: "scan", element: <Scan /> },
      { path: "students", element: <Students /> },
      { path: "students/:studentid", element: <StudentDetail /> },
      { path: "centers", element: <Centers /> },
      { path: "sessions", element: <Sessions /> },
      { path: "content", element: <Content /> },
      { path: "questions", element: <Questions /> },
      { path: "exams", element: <Exams /> },
      { path: "codes", element: <Codes /> },
      { path: "verify", element: <Verify /> },
      { path: "announcements", element: <Announcements /> },
      { path: "tickets", element: <Tickets /> },
    ],
  },
];
