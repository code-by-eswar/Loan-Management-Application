import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import './App.css'; // Ensure this file exists
import AdminDashboard from './components/Admin/AdminDashboard';
import Login from './components/Auth/Login';

import Login from './components/Auth/Login';
import CustomerSupportForm from './pages/CustomerSupportForm';
import './App.css'; // Ensure this file exists
import AdminDashboard from './components/Admin/AdminDashboard';

import Otp from './components/Auth/Otp';
import Signup from './components/Auth/SignUp';
import LoanOfficerDashboard from './components/Officer/LoanOfficerDashboard';
import UserDashboard from './components/User/UserDashboard';
import Home from './pages/Home';
import NotFound from './pages/NotFound'; // Assuming you have a NotFound component

import Profile from './pages/Profile';







function App() {
  return (
    <div className="App">
      <Router>
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/userdashboard" element={<UserDashboard/>}/>
          {/* <Route path="/support" element={<CustomerSupportForm />} /> */}
          <Route path="/admindashboard" element={<AdminDashboard />} />
          <Route path="/loanofficerdashboard" element={<LoanOfficerDashboard />} />
          <Route path="/notfound" element={<NotFound />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/profile" element={<Profile />} />

            <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/userdashboard" element={<UserDashboard/>}/>
          <Route path="/support" element={<CustomerSupportForm />} />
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
