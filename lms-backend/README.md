# lms-backend

This is the backend for the Loan Management System (LMS), built with Spring Boot.

## Prerequisites

- Java 21 (recommended)
- Maven 3.8+
- MySQL or SQL Server database

## Setup

1. **Update Java Version**
   - Make sure your `pom.xml` uses `<java.version>21</java.version>`.
   - Install JDK 21 and set it as your default Java version.

2. **Database Configuration**
   - Edit `src/main/resources/application.properties` to set your database connection details:
     ```properties
     spring.datasource.url=jdbc:mysql://localhost:3306/lms_db
     spring.datasource.username=your_db_user
     spring.datasource.password=your_db_password
     spring.jpa.hibernate.ddl-auto=update
     ```
   - For SQL Server, use:
     ```properties
     spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=lms_db
     spring.datasource.username=your_db_user
     spring.datasource.password=your_db_password
     spring.jpa.hibernate.ddl-auto=update
     ```

3. **Install Dependencies**
   ```powershell
   mvn clean install
   ```

4. **Run the Application**
   ```powershell
   mvn spring-boot:run
   ```

## Project Structure

- `src/main/java/com/Project/lms_backend/model` - Entity classes (uses Lombok for boilerplate code reduction)
- `src/main/java/com/Project/lms_backend/repository` - Spring Data JPA repositories
- `src/main/java/com/Project/lms_backend/service` - Service layer (includes password hashing for security)
- `src/main/java/com/Project/lms_backend/controller` - REST controllers
- `src/main/resources/application.properties` - Configuration

## Security

- **Password Hashing:**  
  User passwords are securely hashed using SHA-256 before being stored in the database. This helps protect user credentials in case of a data breach.

## Lombok

- The project uses [Lombok](https://projectlombok.org/) annotations (such as `@Data`) in model/entity classes to reduce boilerplate code for getters, setters, constructors, etc.
- Make sure your IDE has the Lombok plugin enabled for proper code generation.

## Common Commands

- **Build the project:**  
  `mvn clean install`
- **Run tests:**  
  `mvn test`
- **Run the app:**  
  `mvn spring-boot:run`

## Troubleshooting

- If you see `error: release version 24 not supported`, change `<java.version>` in `pom.xml` to `21` and use JDK 21.
- Make sure your database is running and accessible.
- If Maven cannot find plugins, check your internet connection and run `mvn clean install` again.

## License

This project is for demonstration purposes.
