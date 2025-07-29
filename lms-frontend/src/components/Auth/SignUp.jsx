

// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const Signup = () => {
//   const [form, setForm] = useState({ name: "", email: "", password: "", role: "BORROWER" });
//   const [message, setMessage] = useState("");
//   const [emailError, setEmailError] = useState("");
//   const [passwordError, setPasswordError] = useState("");
//   const [passwordStrength, setPasswordStrength] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     console.log("Signup component mounted");
//   }, []);

//   useEffect(() => {
//   if (message) {
//     const timer = setTimeout(() => {
//       setMessage("");
//     }, 2000); // hide after 2 seconds
//     return () => clearTimeout(timer); // cleanup if unmounted early
//   }
// }, [message]);
//   const validateEmail = (email) => {
//     return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//   };

//   const validatePassword = (password) => {
//     return /^(?=.*[0-9])(?=.*[!@#$%^&])[A-Za-z0-9!@#$%^&]{8,}$/.test(password);
//   };

//   const getPasswordStrength = (password) => {
//     if (password.length < 8) return "Too short";
//     let strength = 0;
//     if (/[A-Z]/.test(password)) strength++;
//     if (/[a-z]/.test(password)) strength++;
//     if (/[0-9]/.test(password)) strength++;
//     if (/[!@#$%^&*]/.test(password)) strength++;
//     if (strength <= 2) return "Weak";
//     if (strength === 3) return "Medium";
//     if (strength === 4) return "Strong";
//     return "";
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm({ ...form, [name]: value });

//     if (name === "email") {
//       setEmailError(validateEmail(value) ? "" : "Invalid email format");
//     }

//     if (name === "password") {
//       setPasswordError(validatePassword(value)
//         ? ""
//         : "Password must be at least 8 characters, include a number and a special character"
//       );
//       setPasswordStrength(getPasswordStrength(value));
//     }
//   };

//   const handleSignup = async (e) => {
//     e.preventDefault();
    

//     if (!validateEmail(form.email)) {
//       setEmailError("Invalid email format");
//       return;
//     }
//     if (!validatePassword(form.password)) {
//       setPasswordError("Password must be at least 8 characters, include a number and a special character");
//       return;
//     }

//     try {
//       const res = await axios.post(
//         "http://localhost:8080/api/auth/signup",
//         form
//       );
//       setMessage(typeof res.data === "string" ? res.data : "Signup successful");
//       localStorage.setItem("userName", form.name);

//       setTimeout(() => {
//         navigate("/login");
//       }, 1000);
//     } catch (err) {
//       console.error("Signup error:", err);
//       setMessage(err.response?.data || "Signup failed");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-indigo-100 p-4 relative">
//       {message && (
//         <div
//           className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg font-semibold transition-all duration-300 animate-fade-in-down ` +
//             (message.toLowerCase().includes("failed") || message.toLowerCase().includes("error")
//               ? "bg-red-100 text-red-800 border border-red-300"
//               : "bg-green-100 text-green-800 border border-green-300")}
//           style={{ minWidth: 250, maxWidth: 400 }}
//         >
//           {message}
//         </div>
//       )}

//       <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
//         <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">Signup</h2>
//         <form onSubmit={handleSignup} className="space-y-5">
//           <div>
//             <label className="block text-gray-700 mb-1">Role</label>
//             <select
//               name="role"
//               value={form.role}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               required
//             >
//               <option value="BORROWER">BORROWER</option>
//               <option value="OFFICER">OFFICER</option>
//               <option value="ADMIN">ADMIN</option>
//             </select>
//           </div>

//           <div>
//             <label className="block text-gray-700 mb-1">Name</label>
//             <input
//               type="text"
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               placeholder="Enter your name"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 mb-1">Email</label>
//             <input
//               type="email"
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               placeholder="Enter your email"
//               required
//             />
//             {emailError && <p className="text-red-600 text-xs mt-1">{emailError}</p>}
//           </div>

//           <div>
//             <label className="block text-gray-700 mb-1">Password</label>
//             <input
//               type="password"
//               name="password"
//               value={form.password}
//               onChange={handleChange}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//               placeholder="Enter your password"
//               required
//             />
//             {passwordError && <p className="text-red-600 text-xs mt-1">{passwordError}</p>}
//             {form.password && (
//               <div className="mt-1">
//                 <span className={`text-xs font-semibold px-2 py-1 rounded ${
//                   passwordStrength === "Strong"
//                     ? "bg-green-100 text-green-700"
//                     : passwordStrength === "Medium"
//                     ? "bg-yellow-100 text-yellow-700"
//                     : passwordStrength === "Weak"
//                     ? "bg-red-100 text-red-700"
//                     : "bg-gray-100 text-gray-700"
//                 }`}>
//                   Password strength: {passwordStrength}
//                 </span>
//               </div>
//             )}
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200"
//           >
//             Sign Up
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Signup;
