import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import Users from "../pages/admin/Users";
import Calls from "../pages/admin/Calls";
import Import from "../pages/admin/Import";
import Settings from "../pages/admin/Settings";

export const adminRoutes = [
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "users", element: <Users /> },
      { path: "calls", element: <Calls /> },
      { path: "import", element: <Import /> },
      { path: "settings", element: <Settings /> },
    ],
  },
];
