package com.Project.lms_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Project.lms_backend.model.Emi;
import com.Project.lms_backend.model.Loan;

public interface EmiRepository extends JpaRepository<Emi, Long> {
    List<Emi> findByLoan(Loan loan);
}
