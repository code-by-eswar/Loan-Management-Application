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

   *Additional packages used in the project:*

   * **@headlessui/react** (for dropdowns and modals)
   * **@heroicons/react** (for icons)
   * **clsx** (for conditional class management)
   * **date-fns** (for date formatting)

4. **Run the Application**

   After installing the packages, use the following commands to start the app:

   ```bash
   npm install
   npm start
   ```

**Key Features Implemented**

* **Home Page**: Added a dynamic EMI calculator for guest users to estimate total loan repayment, interest, and monthly EMI.

* **Customer Support Page**: Created a static support form and implemented backend to save queries (name, email, mobile, message) into the database for further follow-up and tracking.

* **Login and Signup**: Designed forms for user authentication.

* **OTP Verification**: Implemented OTP page as part of secure login/registration flow.

* **User Profile Management**: Users can view and update their basic details such as name and password.

* **Dashboards**: Integrated three separate dashboards based on roles:

  * Admin Dashboard
  * Loan Officer Dashboard
  * Borrower/User Dashboard

* **Apply Loan Functionality**: Implemented loan application feature for users. Users can view their loan history and submit new loan applications. Once submitted, the application is sent to the loan officer for review.

* **Loan Officer Dashboard Enhancements**: Created views for total applications, pending applications, approved applications, and rejected applications.

* **Admin Dashboard Enhancements**:

  * **User Management**: Admin can view and manage borrower details by name or email.
  * **Loan Application Management**: Admin can approve or reject loan applications.
  * **Loan Product Management**: Admin can create, update, delete, and view loan products.

All pages are styled using Tailwind CSS and designed for responsiveness and clean layout.

---
