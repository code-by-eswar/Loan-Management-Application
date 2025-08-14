package com.Project.lms_backend.repository;

import com.Project.lms_backend.model.Emi;
import com.Project.lms_backend.model.Loan;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EmiRepository extends JpaRepository<Emi, Long> {
    List<Emi> findByLoan(Loan loan);
}
