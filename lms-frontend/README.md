# 💳 Loan Management System – Frontend

The **Loan Management System (LMS)** is a comprehensive web-based platform built to streamline and manage the complete loan lifecycle for **administrators**, **loan officers**, and **borrowers**.  

This frontend is developed with **React.js** and styled using **Tailwind CSS**, ensuring a **responsive UI**, **smooth interactions**, **secure authentication**, and **role-based dashboards** for different stakeholders.

---

## 📌 Features

### 🏠 Public Pages
- **Dynamic EMI Calculator** – Allows guests to estimate total repayment, interest, and monthly EMI.
- **Customer Support Form** – Captures queries (name, email, mobile, message) and stores them in the backend for follow-up.

### 🔐 Authentication
- **Login & Signup** forms with role selection.
- **OTP Verification** for enhanced security.
- Role-based redirection: **Admin**, **Loan Officer**, **Borrower**.

### 👤 User Profile Management
- View and update **name** and **password**.

### 📊 Dashboards
#### **Admin Dashboard**
- Manage Borrowers: View and search by name or email.
- Manage Loan Applications: Approve or reject requests.
- Loan Product Management: Create, update, delete, and view loan products.
- **Support Requests Panel** – View and resolve user support queries.
- **Audit Logs** – Track every action taken on loan applications.
- **Charts & Graphs** – Visual representation of application statuses, user roles, and EMI trends.

#### **Loan Officer Dashboard**
- View total applications, pending, approved, and rejected applications.
- Review and update loan statuses.

#### **Borrower Dashboard**
- Apply for new loans.
- View loan history and application statuses.
- **Acknowledgment Letter Download** – Available after loan approval.
- **EMI Schedule View** – Complete list of EMI payments and due dates.

---


## ⚙️ Tech Stack

**Frontend:**
- [React.js](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router DOM](https://reactrouter.com/)
- [Axios](https://axios-http.com/)

**UI Enhancements:**
- [@headlessui/react](https://headlessui.dev/) – Accessible UI components
- [@heroicons/react](https://heroicons.com/) – Icons
- [clsx](https://github.com/lukeed/clsx) – Conditional classNames
- [date-fns](https://date-fns.org/) – Date formatting

---

## 🚀 Setup Guide

### 1️⃣ Create React App
```bash
npx create-react-app lms-frontend
cd lms-frontend
````

---

### 2️⃣ Install Tailwind CSS

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**Edit `tailwind.config.js`:**

```js
content: ["./src/**/*.{js,jsx,ts,tsx}"]
```

**Edit `src/index.css`:**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

*(Ensure `index.css` is imported in `index.js`)*

---

### 3️⃣ Install Required Packages

```bash
npm install react-router-dom axios
```

**Additional Packages:**

```bash
npm install @headlessui/react @heroicons/react clsx date-fns
```

---

### 4️⃣ Run the Application

```bash
npm install
npm start
```

---
