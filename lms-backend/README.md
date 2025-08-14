
# lms-backend

Backend for the Loan Management System (LMS), built with Spring Boot. It provides RESTful APIs for user authentication, loan management, EMI schedules, penalties, audit logs, and more.

## Prerequisites

- Java 21 (recommended)
- Maven 3.8+
- MySQL or SQL Server database

## Setup

1. *Update Java Version*
   - Make sure your pom.xml uses <java.version>21</java.version>.
   - Install JDK 21 and set it as your default Java version.

2. *Database Configuration*
   - Edit src/main/resources/application.properties to set your database connection details:
     properties
     spring.datasource.url=jdbc:mysql://localhost:3306/lms_db
     spring.datasource.username=your_db_user
     spring.datasource.password=your_db_password
     spring.jpa.hibernate.ddl-auto=update
     
   - For SQL Server, use:
     properties
     spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=lms_db
     spring.datasource.username=your_db_user
     spring.datasource.password=your_db_password
     spring.jpa.hibernate.ddl-auto=update

   - Create .env file and insert all the above configurations in .env file
     

3. *Install Dependencies*
   powershell
   mvn clean install
   

4. *Run the Application*
   powershell
   mvn spring-boot:run
   


## Project Structure

- **model/**: Entity classes for User, Role, Loan, LoanProduct, Emi, Penalty, Otp, AuditLog, Document
- **repository/**: Spring Data JPA repositories for User, Otp, etc.
- **service/**: Business logic for Auth, User, Otp, Email
- **controller/**: REST controllers for authentication and user profile
- **Security/**: JWT utilities and authorization filter
- **config/**: Security and CORS configuration
- **resources/application.properties**: Main configuration file

## Security

- *Bcrypt*  
  User passwords are securely hashed using Bcrypt before being stored in the database. This helps protect user credentials in case of a data breach.

## Lombok

- The project uses [Lombok](https://projectlombok.org/) annotations (such as @Data) in model/entity classes to reduce boilerplate code for getters, setters, constructors, etc.
- Make sure your IDE has the Lombok plugin enabled for proper code generation.

## Common Commands

- *Build the project:*  
  mvn clean install
- *Run tests:*  
  mvn test
- *Run the app:*  
  mvn spring-boot:run

## Troubleshooting

- If you see error: release version 24 not supported, change <java.version> in pom.xml to 21 and use JDK 21.
- Make sure your database is running and accessible.
- If Maven cannot find plugins, check your internet connection and run mvn clean install again.


## Features

- User authentication with OTP and password (Bcrypt hashed)
- Role-based access control (Admin, Officer, Borrower)
- JWT-based stateless authentication
- Loan application, approval, rejection, and audit logging
- EMI schedule and penalty management
- Email notifications for OTP



## API Endpoints (Overview)

- `POST /api/auth/signup` – User registration
- `POST /api/auth/signin` – Login (triggers OTP)
- `POST /api/auth/verify-otp` – OTP verification (returns JWT)
- `GET /api/user/profile` – Get user profile (JWT required)
- `PUT /api/user/profile` – Update user profile (JWT required)

> For full details, see controller classes in `src/main/java/com/Project/lms_backend/controller/`

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

This project is for demonstration purposes.


## Application.properties & Environment

- Set DB, mail, and JWT secrets in `.env` and reference them in `application.properties`.
- Example:
  ```properties
  spring.datasource.url=${DB_URL}
  spring.datasource.username=${DB_USERNAME}
  spring.datasource.password=${DB_PASSWORD}
  jwt.secret=${JWT_SECRET}
  jwt.expiration=${JWT_EXPIRATION}
  spring.mail.username=${MAIL_USERNAME}
  spring.mail.password=${MAIL_PASSWORD}
  ```

## Main Models

- **User**: id, name, email, password, role, active, createdAt
- **Role**: BORROWER, OFFICER, ADMIN
- **Loan**: id, user, product, amount, termMonths, interestRate, status, purpose, reviewedBy, reason
- **LoanProduct**: id, name, interestRate, minAmount, maxAmount, tenureMonths
- **Emi**: id, dueDate, amount, status (PAID/DUE/OVERDUE), paidAt, loan
- **Penalty**: id, emi, user, amount, reason, issuedDate
- **Otp**: id, user, otpCode, type, used, createdAt, expiresAt
- **AuditLog**: id, action (APPROVED/REJECTED/FORWARDED), user, loan, timestamp, notes
- **Document**: id, fileName, fileType, filePath, uploadedAt, loan

## Security

- Passwords are hashed with Bcrypt
- JWT tokens for authentication
- CORS enabled for frontend (http://localhost:3000)

## How to Run

1. Configure `.env` and `application.properties`
2. Build: `mvn clean install`
3. Run: `mvn spring-boot:run`

---
For questions or contributions, open an issue or pull request.
