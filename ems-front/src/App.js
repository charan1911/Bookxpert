import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomeFrontPage from "./Components/Home/HomeFrontPage";
import Signup from "./Components/auth/Signup";
import Login from "./Components/auth/Login";
import EmployeeDashboard from "./Components/EmployeeDashboard/EmployeeDashboard";
import EmployeesList from "./Components/EmployeeDashboard/EmployeesList";
import UploadEmployeeData from "./Components/EmployeeDashboard/UploadEmployeeData";
import SettingsPage from "./Components/EmployeeDashboard/SettingsPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeFrontPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/Dashboard" element={<EmployeeDashboard />} />
        <Route path="/EmployeesList" element={<EmployeesList />} />
        <Route path="/UploadEmployeeData" element={<UploadEmployeeData/>} />
        <Route path="/SettingsPage" element={<SettingsPage/>} />
      </Routes>
    </Router>
  );
}

export default App;
