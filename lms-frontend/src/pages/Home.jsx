import Lottie from "lottie-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import benefitsAnim from "../assets/Benefits.json";
import { Typewriter } from 'react-simple-typewriter';

/* ---- Loan products config ---- */
const PRODUCTS = {
  personal: {
    key: "personal",
    label: "Personal Loan",
    min: 50000,
    max: 1500000,
    annualRate: 13.5,
    tenureMin: 12,
    tenureMax: 84,
    blurb: "Flexible personal loans for medical, travel, education, or emergencies.",
  },
  home: {
    key: "home",
    label: "Home Loan",
    min: 500000,
    max: 10000000,
    annualRate: 8.25,
    tenureMin: 60,
    tenureMax: 360,
    blurb: "Affordable home loans to buy, build, or renovate your house.",
  },
  business: {
    key: "business",
    label: "Business Loan",
    min: 100000,
    max: 5000000,
    annualRate: 12.5,
    tenureMin: 12,
    tenureMax: 120,
    blurb: "Quick business loans for working capital or expansion.",
  },
  education: {
    key: "education",
    label: "Education Loan",
    min: 50000,
    max: 2000000,
    annualRate: 10.5,
    tenureMin: 12,
    tenureMax: 84,
    blurb: "Support your academic journey with flexible education loans.",
  },
};

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/* ---- EMI calculation ---- */
function computeEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  if (principal <= 0 || months <= 0) return { emi: 0, totalPayable: 0, totalInterest: 0 };
  if (r === 0) {
    const emi = principal / months;
    const totalPayable = emi * months;
    return { emi, totalPayable, totalInterest: totalPayable - principal };
  }
  const pow = Math.pow(1 + r, months);
  const emi = (principal * r * pow) / (pow - 1);
  const totalPayable = emi * months;
  return { emi, totalPayable, totalInterest: totalPayable - principal };
}

const Home = () => {
  /* ---- Selection & inputs (text) ---- */
  const [selectedKey, setSelectedKey] = useState(null);
  const selected = selectedKey ? PRODUCTS[selectedKey] : null;
  const [showCursor, setShowCursor] = useState(true);

  // Keep raw strings so the user can clear while typing
  const [amountStr, setAmountStr] = useState("");
  const [tenureStr, setTenureStr] = useState("");

  // Initialize defaults when a loan is chosen
  useEffect(() => {
    if (!selected) return;
    setAmountStr(String(selected.min));
    setTenureStr(String(selected.tenureMin));
  }, [selectedKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Parse numbers from strings (digits only; empty -> 0)
  const amount = useMemo(() => {
    if (amountStr.trim() === "") return 0;
    const digits = amountStr.replace(/\D/g, "");
    return parseInt(digits, 10) || 0;
  }, [amountStr]);

  const tenure = useMemo(() => {
    if (tenureStr.trim() === "") return 0;
    const digits = tenureStr.replace(/\D/g, "");
    return parseInt(digits, 10) || 0;
  }, [tenureStr]);

  // EMI results depend on parsed numbers
  const { emi, totalPayable, totalInterest } = useMemo(() => {
    if (!selected) return { emi: 0, totalPayable: 0, totalInterest: 0 };
    return computeEmi(amount, selected.annualRate, tenure);
  }, [selected, amount, tenure]);

  // Smooth scroll to calculator
  const calcRef = useRef(null);
  const handleChoose = (key) => {
    setSelectedKey(key);
    setTimeout(() => calcRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-blue-700">Lendly</span>
        </div>
        <div className="flex gap-6">
          <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium mt-2">
            Home
          </Link>
          <Link to="/support" className="text-gray-700 hover:text-blue-600 font-medium mt-2">
            Support
          </Link>
          <Link
            to="/login"
            className="bg-blue-600 text-white px-4 py-2 rounded font-medium shadow hover:bg-blue-700 transition"
          >
            Login/Signup
          </Link>
        </div>
      </nav>

      
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-6 py-12 md:py-20 bg-gradient-to-r from-blue-100 to-indigo-100">
        <div className="max-w-xl mb-8 md:mb-0">
          <h1
            style={{
              fontSize: '3rem',     // big font
              color: '#2563EB',     // custom color (blue example)
              fontWeight: 'bold',
            }}
          >
            <Typewriter
            words={['Manage your Loans Effortlessly']}
            loop={1}
            cursor={showCursor}
            cursorStyle=" "
            typeSpeed={100}
            deleteSpeed={0}
            delaySpeed={1500}
            onDone={() => setShowCursor(false)}
          />
        </h1>
 
          <p className="text-lg text-gray-700 mb-8">
            A modern platform to apply for loans, track your EMIs, and access your account securely—all in one place.
          </p>
          <div className="flex gap-4">
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-white border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-50 transition"
            >
              Login
            </Link>
          </div>
        </div>
        {/* Animation beside the text */}
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <Lottie
            animationData={benefitsAnim}
            loop
            autoplay
            style={{ height: 320, width: 320 }}
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-blue-50 rounded-lg p-6 shadow">
            <div className="text-blue-600 mb-4">
              {/* Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="2" stroke="currentColor" fill="none" />
                <rect x="2" y="9" width="20" height="2" fill="currentColor" />
                <rect x="6" y="15" width="4" height="2" rx="1" fill="currentColor" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2">Apply for Loan</h3>
            <p className="text-gray-600">Quickly submit your loan application online and get instant updates.</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-6 shadow">
            <div className="text-blue-600 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <rect x="3" y="13" width="4" height="8" rx="1" fill="currentColor" />
                <rect x="9" y="9" width="4" height="12" rx="1" fill="currentColor" />
                <rect x="15" y="5" width="4" height="16" rx="1" fill="currentColor" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2">Track EMIs</h3>
            <p className="text-gray-600">Monitor your EMI schedule and payment status with ease.</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-6 shadow">
            <div className="text-blue-600 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <rect x="5" y="11" width="14" height="8" rx="2" strokeWidth="2" stroke="currentColor" fill="none" />
                <path d="M7 11V7a5 5 0 0110 0v4" strokeWidth="2" stroke="currentColor" fill="none" />
                <circle cx="12" cy="15" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2">Secure Access</h3>
            <p className="text-gray-600">Your data is protected with industry-standard security measures.</p>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="px-6 py-12 bg-gradient-to-r from-indigo-50 to-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4">About Us</h2>
          <p className="text-gray-700 text-lg">
            LoanMS is dedicated to making loan management simple, transparent, and accessible for everyone.
            Our platform empowers users to apply for loans, track their repayments, and manage their finances with ease.
            We believe in customer-centric service, security, and innovation to help you achieve your financial goals.
          </p>
        </div>
      </section>

      {/* Types of Loans -> Buttons */}
      <section className="px-6 py-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-6 text-center">
            Types of Loans We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.values(PRODUCTS).map((p) => (
              <button
                key={p.key}
                onClick={() => handleChoose(p.key)}
                className={`text-center px-4 py-4 rounded-lg font-semibold shadow transition ${
                  selectedKey === p.key ? "bg-blue-700 text-white" : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
                title={p.blurb}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section ref={calcRef} className="px-6 py-10 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
            {selected ? `${selected.label} Calculator` : "Choose a loan to see calculator"}
          </h2>

    {selected ? (
      <>
        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 shadow">
            <div className="text-slate-500 text-sm">Min Amount</div>
            <div className="text-lg font-semibold">{inr.format(selected.min)}</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <div className="text-slate-500 text-sm">Max Amount</div>
            <div className="text-lg font-semibold">{inr.format(selected.max)}</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <div className="text-slate-500 text-sm">Interest Rate</div>
            <div className="text-lg font-semibold">{selected.annualRate}% p.a. (fixed)</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <div className="text-slate-500 text-sm">Tenure Range</div>
            <div className="text-lg font-semibold">
              {selected.tenureMin}–{selected.tenureMax} months
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Inputs as Sliders */}
          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">Adjust Your Loan</h3>

            {/* Loan Amount */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Loan Amount: {inr.format(amount)}
              </label>
              <input
                type="range"
                min={selected.min}
                max={selected.max}
                value={amount}
                onChange={(e) => setAmountStr(e.target.value)}
                className="w-full h-3 bg-blue-100 rounded-lg accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>{inr.format(selected.min)}</span>
                <span>{inr.format(selected.max)}</span>
              </div>
            </div>

            {/* Tenure */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Tenure: {tenure} months
              </label>
              <input
                type="range"
                min={selected.tenureMin}
                max={selected.tenureMax}
                value={tenure}
                onChange={(e) => setTenureStr(e.target.value)}
                className="w-full h-3 bg-blue-100 rounded-lg accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>{selected.tenureMin}</span>
                <span>{selected.tenureMax}</span>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">Your Repayment</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl bg-emerald-50 p-4 text-center">
                <div className="text-sm text-emerald-700">Monthly EMI</div>
                <div className="text-2xl font-bold text-emerald-900 mt-1">{inr.format(Math.round(emi))}</div>
              </div>
              <div className="rounded-xl bg-blue-50 p-4 text-center">
                <div className="text-sm text-blue-700">Total Interest</div>
                <div className="text-2xl font-bold text-blue-900 mt-1">{inr.format(Math.round(totalInterest))}</div>
              </div>
              <div className="rounded-xl bg-indigo-50 p-4 text-center">
                <div className="text-sm text-indigo-700">Total Payable</div>
                <div className="text-2xl font-bold text-indigo-900 mt-1">{inr.format(Math.round(totalPayable))}</div>
              </div>
            </div>
            <div className="mt-6 text-sm text-slate-600">
              Estimate based on fixed annual rate of <span className="font-medium">{selected.annualRate}%</span>.
              Actual approval, rate, and charges may vary.
            </div>
          </div>
        </div>
      </>
    ) : (
      <div className="bg-white rounded-xl p-6 shadow text-slate-600">
        Select a loan type above to view the calculator.
      </div>
    )}
  </div>
</section>

{/* FAQ Section */}
      <section className="px-6 py-12 bg-white border-t">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6 shadow">
              <h3 className="text-lg font-bold mb-2">How to apply for loan?</h3>
              <p className="text-gray-600">Register or log in, go to 'Apply Loans', fill in your details, and submit the form. Our team will review your application and update you on the status.</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-6 shadow">
              <h3 className="text-lg font-bold mb-2">How is my EMI calculated?</h3>
              <p className="text-gray-600">EMI (Equated Monthly Installment) is calculated based on your loan amount, interest rate, and tenure. The calculator on this page gives an estimate.</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-6 shadow">
              <h3 className="text-lg font-bold mb-2">Can I apply for multiple loans at the same time?</h3>
              <p className="text-gray-600">Yes, you can apply for multiple loans, but approvals depend on eligibility, income, and credit history.</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-6 shadow">
              <h3 className="text-lg font-bold mb-2">Is my data secure?</h3>
              <p className="text-gray-600">Absolutely. We use industry-standard security measures to protect your personal and financial information.</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-6 shadow">
              <h3 className="text-lg font-bold mb-2">Can I track my loan status online?</h3>
              <p className="text-gray-600">Yes, once your application is submitted, you can track approval status and EMI schedule from your dashboard.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t mt-auto py-6 px-6 text-center text-gray-600">
        Contact: yasaswinikolluri28@gmail.com | &copy; {new Date().getFullYear()} LoanMS
      </footer>
    </div>
  );
};

export default Home;
