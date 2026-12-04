import { Route , Routes } from "react-router-dom"
import StudentLayout from "../layouts/StudentLayout"


const StudentRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={StudentLayout}/>
        {/* Student Pages */}
    </Routes>
  )
}

export default StudentRoutes