
import { Route, Routes } from "react-router-dom";

import Landing from "../pages/public/Landing";
import Login from "../pages/public/Login";
import Signup from "../pages/public/Signup";
import ForgotPassword from "../pages/public/ForgotPassword";
import Pending from "../pages/public/Pending";
import NotFound from "../pages/NotFound";

function PublicRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/pending" element={<Pending />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default PublicRoutes;
