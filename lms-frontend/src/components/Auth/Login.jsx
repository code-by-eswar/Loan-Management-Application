// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { loginUser } from '../../services/api';

// const Login = ({ onToggle }) => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     role: 'BORROWER',
//     email: '',
//     password: '',
//   });

//   const [notification, setNotification] = useState('');
//   const [error, setError] = useState(false);

//   const handleChange = e => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const showNotification = (message, isError = false) => {
//     setNotification(message);
//     setError(isError);
//     setTimeout(() => setNotification(''), 3000);
//   };

//   const handleSubmit = async e => {
//     e.preventDefault();
//     try {
//       const response = await loginUser(formData);
//       showNotification('Login successful!', false);

//       const userRole = formData.role;
//       setTimeout(() => {
//         if (userRole === 'BORROWER') {
//           navigate('/userdashboard');
//         } else if (userRole === 'ADMIN') {
//           navigate('/admindashboard');
//         } else if (userRole === 'OFFICER') {
//           navigate('/loanofficerdashboard');
//         }
//       }, 1000);
//     } catch (error) {
//       showNotification('Login failed. Check your credentials.', true);
//       console.error('Login error:', error);
//     }
//   };

//   return (
//     <div className="relative w-full max-w-md">
//       {notification && (
//         <div
//           className={`absolute top-0 left-1/2 transform -translate-x-1/2 mt-[-2.5rem] px-4 py-2 rounded-lg text-white shadow-md animate-fade-in 
//             ${error ? 'bg-red-500' : 'bg-blue-600'}`}
//         >
//           {notification}
//         </div>
//       )}

//       <div className="bg-white bg-opacity-90 backdrop-blur-lg shadow-2xl rounded-2xl p-8 w-full animate-fade-in animate-slide-up transition-all duration-500">
//         <h2 className="text-4xl font-extrabold text-center text-blue-700 mb-6">Login</h2>

//         <form onSubmit={handleSubmit} className="space-y-5">
//           <select
//             name="role"
//             value={formData.role}
//             onChange={handleChange}
//             className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//           >
//             <option value="BORROWER">Borrower</option>
//             <option value="OFFICER">Loan Officer</option>
//             <option value="ADMIN">Admin</option>
//           </select>

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             required
//             value={formData.email}
//             onChange={handleChange}
//             className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             required
//             value={formData.password}
//             onChange={handleChange}
//             className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition duration-300"
//           >
//             Login
//           </button>

//           <p className="text-center text-sm text-gray-600 mt-4">
//             Don’t have an account?{' '}
//             <span
//               onClick={onToggle}
//               className="text-blue-600 cursor-pointer hover:underline font-medium"
//             >
//               Register
//             </span>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = ({ onToggle }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    role: 'BORROWER',
    email: '',
    password: '',
  });

  const [notification, setNotification] = useState('');
  const [error, setError] = useState(false);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showNotification = (message, isError = false) => {
    setNotification(message);
    setError(isError);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/api/auth/signin', formData);

      showNotification('Login successful!', false);

      setTimeout(() => {
        navigate('/otp', {
          state: {
            role: formData.role,
            email: formData.email
          }
        });
      }, 1000);
    } catch (error) {
      showNotification('Login failed. Check your credentials.', true);
      console.error('Login error:', error);
    }
  };

  return (
    <div className="relative w-full max-w-md">
      {notification && (
        <div
          className={`absolute top-0 left-1/2 transform -translate-x-1/2 mt-[-2.5rem] px-4 py-2 rounded-lg text-white shadow-md animate-fade-in 
            ${error ? 'bg-red-500' : 'bg-blue-600'}`}
        >
          {notification}
        </div>
      )}

      <div className="bg-white bg-opacity-90 backdrop-blur-lg shadow-2xl rounded-2xl p-8 w-full animate-fade-in animate-slide-up transition-all duration-500">
        <h2 className="text-4xl font-extrabold text-center text-blue-700 mb-6">Login</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          >
            <option value="BORROWER">Borrower</option>
            <option value="OFFICER">Loan Officer</option>
            <option value="ADMIN">Admin</option>
          </select>

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg font-semibold transition duration-300"
          >
            Login
          </button>

          <p className="text-center text-sm text-gray-600 mt-4">
            Don’t have an account?{' '}
            <span
              onClick={onToggle}
              className="text-blue-600 cursor-pointer hover:underline font-medium"
            >
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
