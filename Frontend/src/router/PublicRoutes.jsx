import { Route, Routes } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";

const PublicRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={PublicLayout} />
      {/* public pages */}
    </Routes>
  );
};

export default PublicRoutes;
