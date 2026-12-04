import { Route, Routes } from "react-router-dom";
import StaffLayout from "../layouts/StaffLayout";

const StaffRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={StaffLayout} />
      {/* staff pages */}
    </Routes>
  );
};

export default StaffRoutes;
