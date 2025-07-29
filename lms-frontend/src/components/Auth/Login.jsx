// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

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
//       const response = await axios.post('http://localhost:8080/api/auth/signin', formData);

//       showNotification('Login successful!', false);

//       setTimeout(() => {
//         navigate('/otp', {
//           state: {
//             role: formData.role,
//             email: formData.email
//           }
//         });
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

// // export default Login;
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const Login = ({ onToggle }) => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     role: 'BORROWER',
//     email: '',
//     password: '',
//   });

//   const [notification, setNotification] = useState('');
//   const [error, setError] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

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
//     setIsLoading(true);
//     try {
//       const response = await axios.post('http://localhost:8080/api/auth/signin', formData);

//       showNotification('Login successful!', false);

//       setTimeout(() => {
//         navigate('/otp', {
//           state: {
//             role: formData.role,
//             email: formData.email
//           }
//         });
//       }, 1000);
//     } catch (error) {
//       showNotification('Login failed. Check your credentials.', true);
//       console.error('Login error:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
//       <div className="relative w-full max-w-md mx-auto">
//         {/* Notification positioned above the form card with proper width */}
//         {notification && (
//           <div className="w-full max-w-md mx-auto absolute -top-20 left-0 right-0">
//             <div
//               className={`px-4 py-3 rounded-lg text-white shadow-lg animate-fade-in z-10 flex items-center mx-4
//                 ${error ? 'bg-red-500' : 'bg-emerald-500'}`}
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5 mr-2 flex-shrink-0"
//                 viewBox="0 0 20 20"
//                 fill="currentColor"
//               >
//                 {error ? (
//                   <path
//                     fillRule="evenodd"
//                     d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
//                     clipRule="evenodd"
//                   />
//                 ) : (
//                   <path
//                     fillRule="evenodd"
//                     d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                     clipRule="evenodd"
//                   />
//                 )}
//               </svg>
//               <span className="truncate">{notification}</span>
//             </div>
//           </div>
//         )}

//         <div className="bg-white rounded-xl shadow-2xl p-8 w-full transition-all duration-300 hover:shadow-xl">
//           <div className="flex justify-center mb-6">
//             <div className="bg-blue-100 p-3 rounded-full">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-10 w-10 text-blue-600"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
//                 />
//               </svg>
//             </div>
//           </div>

//           <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Welcome Back</h2>
//           <p className="text-center text-gray-500 mb-8">Sign in to your account</p>

//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div>
//               <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
//                 Login as
//               </label>
//               <select
//                 id="role"
//                 name="role"
//                 value={formData.role}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//               >
//                 <option value="BORROWER">Borrower</option>
//                 <option value="OFFICER">Loan Officer</option>
//                 <option value="ADMIN">Admin</option>
//               </select>
//             </div>

//             <div>
//               <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//                 Email
//               </label>
//               <input
//                 id="email"
//                 type="email"
//                 name="email"
//                 placeholder="Enter your email"
//                 required
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//               />
//             </div>

//             <div>
//               <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
//                 Password
//               </label>
//               <input
//                 id="password"
//                 type="password"
//                 name="password"
//                 placeholder="Enter your password"
//                 required
//                 value={formData.password}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
//               />
//             </div>

//             <button
//               type="submit"
//               disabled={isLoading}
//               className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition duration-300 ${
//                 isLoading
//                   ? 'bg-blue-400 cursor-not-allowed'
//                   : 'bg-blue-600 hover:bg-blue-700'
//               }`}
//             >
//               {isLoading ? (
//                 <div className="flex items-center justify-center">
//                   <svg
//                     className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
//                     xmlns="http://www.w3.org/2000/svg"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                   >
//                     <circle
//                       className="opacity-25"
//                       cx="12"
//                       cy="12"
//                       r="10"
//                       stroke="currentColor"
//                       strokeWidth="4"
//                     ></circle>
//                     <path
//                       className="opacity-75"
//                       fill="currentColor"
//                       d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//                     ></path>
//                   </svg>
//                   Signing in...
//                 </div>
//               ) : (
//                 'Sign In'
//               )}
//             </button>

//             <div className="text-center text-sm text-gray-600 mt-6 space-y-3">
//               <p>
//                 Don't have an account?{' '}
//                 <button
//                   type="button"
//                   onClick={onToggle}
//                   className="text-blue-600 hover:text-blue-800 font-medium hover:underline focus:outline-none"
//                 >
//                   Register
//                 </button>
//               </p>
//               <p>
//                 <button
//                   type="button"
//                   onClick={() => navigate('/')}
//                   className="text-gray-600 hover:text-gray-800 font-medium hover:underline focus:outline-none flex items-center justify-center mx-auto"
//                 >
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="h-4 w-4 mr-1"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M10 19l-7-7m0 0l7-7m-7 7h18"
//                     />
//                   </svg>
//                   Back to Home
//                 </button>
//               </p>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ onToggle }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    role: 'BORROWER',
    email: '',
    password: '',
  });

  const [notification, setNotification] = useState('');
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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
    setIsLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/api/auth/signin', formData);
      showNotification('Login successful! Redirecting...', false);
      setTimeout(() => {
        navigate('/otp', {
          state: {
            role: formData.role,
            email: formData.email
          }
        });
      }, 1000);
    } catch (error) {
      showNotification(error.response?.data?.message || 'Login failed. Check your credentials.', true);
      navigate('/login-failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Fixed Notification - now positioned at the top of the screen */}
        {notification && (
          <div className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md px-4`}>
            <div
              className={`rounded-lg p-4 text-white shadow-lg flex items-center ${
                error ? 'bg-red-500' : 'bg-emerald-500'
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 mr-2 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {error ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                )}
              </svg>
              <span className="flex-grow">{notification}</span>
              <button
                onClick={() => setNotification('')}
                className="ml-2 text-white hover:text-gray-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-2xl p-8 w-full transition-all duration-300 hover:shadow-xl">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-3 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
                />
              </svg>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Welcome Back</h2>
          <p className="text-center text-gray-500 mb-8">Sign in to your account</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                Login as
              </label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              >
                <option value="BORROWER">Borrower</option>
                <option value="OFFICER">Loan Officer</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Enter your password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition duration-300 ${
                isLoading
                  ? 'bg-blue-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Signing in...
                </div>
              ) : (
                'Sign In'
              )}
            </button>

            <div className="text-center text-sm text-gray-600 mt-6 space-y-3">
              <p>
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/signup')}
                  className="text-blue-600 hover:text-blue-800 font-medium hover:underline focus:outline-none"
                >
                  Register
                </button>
              </p>
              <p>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="text-gray-600 hover:text-gray-800 font-medium hover:underline focus:outline-none flex items-center justify-center mx-auto"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                  Back to Home
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;