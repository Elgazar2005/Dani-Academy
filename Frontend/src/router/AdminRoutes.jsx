import { Route, Routes } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={AdminLayout} />
    </Routes>
  );
};

export default AdminRoutes;
