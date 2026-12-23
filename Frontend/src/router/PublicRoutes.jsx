import PublicLayout from "../layouts/PublicLayout";
import Landing from "../pages/public/Landing";
import Login from "../pages/public/Login";
import Signup from "../pages/public/Signup";
import ForgotPassword from "../pages/public/ForgotPassword";
import Pending from "../pages/public/Pending";
import NotFound from "../pages/NotFound";

export const publicRoutes = [
  {
    element: <PublicLayout />,
    children: [
      { index: true, element: <Landing /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "pending", element: <Pending /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
