# lms-backend

This is the backend for the Loan Management System (LMS), built with Spring Boot.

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

- src/main/java/com/Project/lms_backend/model - Entity classes (uses Lombok for boilerplate code reduction)
- src/main/java/com/Project/lms_backend/repository - Spring Data JPA repositories
- src/main/java/com/Project/lms_backend/service - Service layer (includes password hashing for security)
- src/main/java/com/Project/lms_backend/controller - REST controllers
- src/main/resources/application.properties - Configuration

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

- User authentication with OTP and password (SHA-256 hashed)
- Role-based access control (Admin, User, Officer)
- RESTful API endpoints


## API Endpoints (Overview)

- /api/auth/login – User login (with OTP)
- /api/auth/signup – User registration
- /api/auth/verify-otp – OTP verification
- /api/users/profile – User profile management (Admin,Borrower,LoanOfficer)


> For full details, see controller classes in src/main/java/com/Project/lms_backend/controller/

## Controllers
- **AdminController**: Handles admin-specific operations.
- **AdminUserController**: Manages admin user-related actions.
- **AuthController**: Manages authentication, including login, signup, and OTP verification.
- **LoanController**: Handles loan-related operations.
- **LoanOfficerController**: Manages loan officer-specific actions.
- **LoanProductController**: Handles loan product management.
- **SupportController**: Manages customer support requests.
- **UserController**: Handles user-specific operations.

## Services
- **AdminUserService**: Provides services for admin user management.
- **AuthService**: Handles authentication logic.
- **EmailService**: Manages email notifications.
- **LoanProductService**: Provides services for loan product management.
- **LoanService**: Handles loan-related business logic.
- **OtpService**: Manages OTP generation and validation.
- **SupportRequestService**: Handles customer support requests.
- **UserService**: Manages user-related operations.

## Models
- **AuditLog**: Represents audit logs for tracking changes.
- **Document**: Represents documents related to loans.
- **Emi**: Represents EMI schedules.
- **Loan**: Represents loan details.
- **LoanProduct**: Represents loan products.
- **LoanStatus**: Represents the status of loans.
- **Otp**: Represents OTP details.
- **Penalty**: Represents penalties for late payments.
- **Role**: Represents user roles.
- **SupportRequest**: Represents customer support requests.
- **User**: Represents user details.

## Repositories
- **LoanProductRepository**: Repository for loan products.
- **LoanRepository**: Repository for loans.
- **OtpRepository**: Repository for OTPs.
- **SupportRequestRepository**: Repository for support requests.
- **UserRepository**: Repository for user data.

## License

This project is for demonstration purposes.

## Application.properties

use your application.properties with your database password and add them in .env file
jwt.secret=${JWT_SECRET} - use your JWT secret key
