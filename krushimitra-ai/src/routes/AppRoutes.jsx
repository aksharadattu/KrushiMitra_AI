import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login/Login";
import SelectRole from "../pages/SelectRole/SelectRole";
import FarmerRegister from "../pages/FarmerRegister/FarmerRegister";
import ExpertRegister from "../pages/ExpertRegister/ExpertRegister";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<SelectRole />} />
        <Route path="/register/farmer" element={<FarmerRegister />} />
        <Route path="/register/expert" element={<ExpertRegister />} />
      </Routes>
    </BrowserRouter>
  );
}