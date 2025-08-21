import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Login from "./components/Auth/Login";
import CustomerSupportForm from "./pages/CustomerSupportForm";
import "./App.css";
import AdminDashboard from "./components/Admin/AdminDashboard";
import ManageUsers from "./components/Admin/ManageUsers";
import ManageLoans from "./components/Admin/ManageLoans";
import LoanStatus from "./components/Admin/LoanStatus";
import Otp from "./components/Auth/Otp";
import Signup from "./components/Auth/SignUp";
import LoanOfficerDashboard from "./components/Officer/LoanOfficerDashboard";
import UserDashboard from "./components/User/UserDashboard";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";
import PrivateRoute from "./components/PrivateRoute"; // ✅ Import private route
import EMISchedule from "./components/EMI/EMISchedule";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/support" element={<CustomerSupportForm />} />
          <Route path="/not-found" element={<NotFound />} />

          {/* Protected Routes */}
          <Route
            path="/userdashboard/:section?"
            element={
              <PrivateRoute allowedRoles={["BORROWER"]}>
                <UserDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/loanofficerdashboard/:section?"
            element={
              <PrivateRoute allowedRoles={["OFFICER"]}>
                <LoanOfficerDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/admindashboard/:section?"
            element={
              <PrivateRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
              </PrivateRoute>
            }
          />

          {/* Admin Sidebar Routes */}
          <Route
            path="/admin/users"
            element={
              <PrivateRoute allowedRoles={["ADMIN"]}>
                <ManageUsers />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/loans"
            element={
              <PrivateRoute allowedRoles={["ADMIN"]}>
                <LoanStatus />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/documents"
            element={
              <PrivateRoute allowedRoles={["ADMIN"]}>
                <div>Document Verification Page</div>
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/manage-loans"
            element={
              <PrivateRoute allowedRoles={["ADMIN"]}>
                <ManageLoans />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/transactions"
            element={
              <PrivateRoute allowedRoles={["ADMIN"]}>
                <div>Transaction Logs Page</div>
              </PrivateRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <PrivateRoute allowedRoles={["ADMIN", "OFFICER", "BORROWER"]}>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route
            path="/emi-schedule"
            element={
              <PrivateRoute allowedRoles={["BORROWER"]}>
                <EMISchedule />
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
