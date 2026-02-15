import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";
import Assignments from "./pages/Assignments";
import Results from "./pages/Results";
import Students from "./pages/Students";
import Faculty from "./pages/Faculty";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/assignments" element={<Assignments />} />
      <Route path="/results" element={<Results />} />
      <Route path="/students" element={<Students />} />
      <Route path="/faculty" element={<Faculty />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default App;
