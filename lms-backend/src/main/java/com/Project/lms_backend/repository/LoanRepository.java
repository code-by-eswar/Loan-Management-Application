package com.Project.lms_backend.repository;


import com.Project.lms_backend.model.Loan;
import com.Project.lms_backend.model.User; // ✅ Import User here

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LoanRepository extends JpaRepository<Loan, Long> {

 
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Project.lms_backend.model.Loan;
import com.Project.lms_backend.model.User; // ✅ Import User here
 
public interface LoanRepository extends JpaRepository<Loan, Long> {
 

    // ✅ Custom query method to fetch loans by user
    List<Loan> findByUser(User user);
}
