import { Route , Routes } from "react-router-dom"
import { ParentLayout } from "../layouts/ParentLayout"


const ParentRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={ParentLayout}/>
    </Routes>
  )
}

export default ParentRoutes