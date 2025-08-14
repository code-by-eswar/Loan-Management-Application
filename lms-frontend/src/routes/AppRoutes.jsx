import React from "react";
import { Routes, Route } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import EMISchedule from "./components/EMI/EMISchedule";
import Dashboard from "./pages/Dashboard"; // example
import Login from "./pages/Login"; // example

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />

      {/* Protected Routes */}
      <Route
        path="/emi-schedule"
        element={
          <PrivateRoute allowedRoles={["BORROWER"]}>
            <EMISchedule />
          </PrivateRoute>
        }
      />

      {/* Example dashboard route */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute allowedRoles={["BORROWER", "ADMIN", "OFFICER"]}>
            <Dashboard />
          </PrivateRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
