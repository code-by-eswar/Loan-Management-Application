import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Login from "./components/Auth/Login";
import CustomerSupportForm from "./pages/CustomerSupportForm";
import "./App.css";
import AdminDashboard from "./components/Admin/AdminDashboard";
import Otp from "./components/Auth/Otp";
import Signup from "./components/Auth/SignUp";
import LoanOfficerDashboard from "./components/Officer/LoanOfficerDashboard";
import UserDashboard from "./components/User/UserDashboard";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";
import PrivateRoute from "./components/PrivateRoute"; // ✅ Import private route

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
            path="/userdashboard"
            element={
              <PrivateRoute allowedRoles={["BORROWER"]}>
                <UserDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/loanofficerdashboard"
            element={
              <PrivateRoute allowedRoles={["OFFICER"]}>
                <LoanOfficerDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/admindashboard"
            element={
              <PrivateRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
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
        </Routes>
      </Router>
    </div>
  );
}

export default App;
