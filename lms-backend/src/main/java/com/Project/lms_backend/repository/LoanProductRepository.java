package com.Project.lms_backend.repository;

import com.Project.lms_backend.model.LoanProduct;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoanProductRepository extends JpaRepository<LoanProduct, Long> {
    // No extra methods needed now — JpaRepository gives us findById, findAll, etc.
}
