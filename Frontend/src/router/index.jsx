import { createBrowserRouter } from "react-router-dom";
import { publicRoutes }  from "./PublicRoutes";
import { StudentRoutes } from "./StudentRoutes";
import { parentRoutes } from "./ParentRoutes";
import { staffRoutes } from "./StaffRoutes";
import { adminRoutes } from "./AdminRoutes";

const router = createBrowserRouter([
  ...publicRoutes,
  ...StudentRoutes,
  ...parentRoutes,
  ...staffRoutes,
  ...adminRoutes,
]);

export default router;
