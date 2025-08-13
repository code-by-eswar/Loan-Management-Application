package com.Project.lms_backend.repository;

import com.Project.lms_backend.model.SupportRequest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SupportRequestRepository extends JpaRepository<SupportRequest, Long> {
    
}
