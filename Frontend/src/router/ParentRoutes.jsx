import ParentLayout from "../layouts/ParentLayout";
import Overview from "../pages/parent/Overview";
import Attendance from "../pages/parent/Attendance";
import Grades from "../pages/parent/Grades";

export const parentRoutes = [
  {
    path: "/parent",
    element: <ParentLayout />,
    children: [
      {
        index: true,
        element: <Overview />,
      },
      {
        path: "attendance",
        element: <Attendance />,
      },
      {
        path: "grades",
        element: <Grades />,
      },
    ],
  },
];
