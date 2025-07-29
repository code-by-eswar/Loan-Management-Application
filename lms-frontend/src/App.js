import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AuthPage from './components/Auth/AuthPage';

import Signup from './components/Auth/SignUp';
import LoginFailed from './components/Auth/LoginFailed';
import UserDashboard from './components/User/UserDashboard';
import AdminDashboard from './components/Admin/AdminDashboard';
import LoanOfficerDashboard from './components/Officer/LoanOfficerDashboard';
import Home from './pages/Home';
import NotFound from './pages/NotFound'; // Assuming you have a NotFound component
import './App.css'; // Ensure this file exists
import Otp from './components/Auth/Otp';





function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
            <Route path="/" element={<Home />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/signup" element={<AuthPage />} />
          <Route path="/login-failed" element={<LoginFailed />} />
          <Route path="/userdashboard" element={<UserDashboard/>}/>

          <Route path="/admindashboard" element={<AdminDashboard />} />
          <Route path="/loanofficerdashboard" element={<LoanOfficerDashboard />} />
          <Route path="/not-found" element={<NotFound />} />
          <Route path="/otp" element={<Otp />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
