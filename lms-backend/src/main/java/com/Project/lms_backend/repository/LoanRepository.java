package com.Project.lms_backend.repository;
 
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Project.lms_backend.model.Loan;
import com.Project.lms_backend.model.LoanProduct;
import com.Project.lms_backend.model.User;
 
public interface LoanRepository extends JpaRepository<Loan, Long> {
   
    // ✅ Custom query method to fetch loans by user
    List<Loan> findByUser(User user);

     // ✅ Check if a user already applied for a specific loan product
    boolean existsByUserAndProduct(User user, LoanProduct product);
}
 