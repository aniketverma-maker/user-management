import { Routes, Route } from "react-router-dom";
import Users from "../pages/Users";
import AddEditUser from "../pages/AddEditUser";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Users />} />
      <Route path="/add" element={<AddEditUser />} />
      <Route path="/edit/:id" element={<AddEditUser />} />
    </Routes>
  );
}

export default AppRoutes;
