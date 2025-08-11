import axios from "axios";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Otp = () => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");


  const [success, setSuccess] = useState(""); // ✅ For success message


  const navigate = useNavigate();
  const location = useLocation();

  const { email, role } = location.state || {};

  const handleVerify = async () => {
    if (!otp) {
      setError("Please enter the OTP");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/verify-otp",
        {
          email,
          role,
          otp,
        }
      );


      console.log("OTP response:", response.data);
      localStorage.setItem("token", response.data);
      localStorage.setItem("userName", email.split("@")[0]);
      localStorage.setItem("role", role);




      if (role === "OFFICER") {
        localStorage.setItem("officerEmail", email); // ✅ Only store for officer
      }
      if (response.status === 200) {
        setError("");
        setSuccess("✅ OTP verified successfully! Redirecting...");
        setTimeout(() => {
          if (role === "BORROWER") navigate("/userdashboard");
          else if (role === "ADMIN") navigate("/admindashboard");
          else if (role === "OFFICER") navigate("/loanofficerdashboard");
          else navigate("/");

        }, 2000);

      console.log("OTP response:", response.data);
      localStorage.setItem("token", response.data); // because response.data is just the token string
      localStorage.setItem("userName", email.split("@")[0]);
      localStorage.setItem("role", role);



        }, 2000); // ✅ Wait 2 seconds





      // default name (you can update it later)
      // ✅ Optional: save name for display
      if (response.status === 200) {
        setError("");
        if (role === "BORROWER") navigate("/userdashboard");
        else if (role === "ADMIN") navigate("/admindashboard");
        else if (role === "OFFICER") navigate("/loanofficerdashboard");
        else navigate("/");

      } else {
        setError("Invalid OTP");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data || "OTP verification failed");
    }
  };

  return (
    <div className="min-h-screen background-image flex items-center justify-center p-4">
      <div
        className="w-full max-w-md bg-white p-8 rounded-xl shadow-[0_22px_70px_rgba(0,0,0,0.55),0_8px_24px_rgba(0,0,0,0.35)]
                   hover:shadow-[0_28px_90px_rgba(0,0,0,0.65),0_10px_32px_rgba(0,0,0,0.45)]
                   transition-all duration-300"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          OTP Verification
        </h2>
        <p className="text-center text-gray-600 mb-4">
          Please enter the OTP sent to your email.
        </p>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        <button
          onClick={handleVerify}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300"
        >
          Verify OTP
        </button>

        {error && (
          <p className="text-red-600 mt-4 text-center font-medium">{error}</p>
        )}






        {success && (
          <p className="text-green-600 mt-4 text-center font-medium">
            {success}
          </p>
        )}






      </div>
    </div>
  );
};

export default Otp;
