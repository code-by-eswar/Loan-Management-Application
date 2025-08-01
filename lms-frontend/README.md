**Project Introduction**

The Loan Management System (LMS) is a web-based application designed to simplify and manage the complete loan lifecycle for various stakeholders including administrators, loan officers, and borrowers. This project focuses on building a user-friendly and responsive frontend using React and Tailwind CSS, providing smooth user interactions, secure authentication, and role-based dashboard access.

**📘 LMS Frontend Setup Guide**

This guide explains how we set up the React frontend for the Loan Management System (LMS) project using Tailwind CSS, axios, and react-router-dom.

---

**✅ Step-by-Step Setup**

1. **Create a New React App**

   Use create-react-app to initialize the project:

   ```bash
   npx create-react-app lms-frontend
   cd lms-frontend
   ```

2. **Install Tailwind CSS**

   Install Tailwind and its dependencies:

   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```

   Update `tailwind.config.js`:

   ```js
   content: ["./src/**/*.{js,jsx,ts,tsx}"]
   ```

   Update `src/index.css`:

   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

   Make sure `index.css` is imported in `index.js`.

3. **Install Required Packages**

   Install essential dependencies for routing and API calls:

   ```bash
   npm install react-router-dom axios
   ```

4. **Run the Application**

   After installing the packages, use the following commands to start the app:

   ```bash
   npm install
   npm start
   ```

**Key Features Implemented**

* **Home Page**: Added a dynamic EMI calculator for guest users to estimate total loan repayment, interest, and monthly EMI.

* **Customer Support Page**: Created a static support form; to be connected to the backend for storing queries in future updates.

* **Login and Signup**: Designed forms for user authentication.

* **OTP Verification**: Implemented OTP page as part of secure login/registration flow.

* **User Profile Management**: Users can view and update their basic details such as name and password.

* **Dashboards**: Integrated three separate dashboards based on roles:

  * Admin Dashboard
  * Loan Officer Dashboard
  * Borrower/User Dashboard

All pages are styled using Tailwind CSS and designed for responsiveness and clean layout.

---
