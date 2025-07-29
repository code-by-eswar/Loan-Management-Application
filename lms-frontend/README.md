📘 LMS Frontend Setup Guide
This guide explains how we set up the React frontend for the Loan Management System (LMS) project using Tailwind CSS, axios, and react-router-dom.

✅ Step-by-Step Setup
1. Create a New React App
Use create-react-app to initialize the project:

bash
Copy
Edit
npx create-react-app lms-frontend
cd lms-frontend
2. Install Tailwind CSS
Install Tailwind and its dependencies:

bash
Copy
Edit
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
Update tailwind.config.js:

js
Copy
Edit
content: ["./src/**/*.{js,jsx,ts,tsx}"]
Update src/index.css:

css
Copy
Edit
@tailwind base;
@tailwind components;
@tailwind utilities;
Make sure index.css is imported in index.js.

3. Install Required Packages
Install essential dependencies for routing and API calls:

bash
Copy
Edit
npm install react-router-dom axios