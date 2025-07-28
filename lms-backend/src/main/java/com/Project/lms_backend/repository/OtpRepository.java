package com.Project.lms_backend.repository;

import com.Project.lms_backend.model.Otp;
import com.Project.lms_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface OtpRepository extends JpaRepository<Otp, Long> {
    Optional<Otp> findTopByUserAndTypeAndUsedFalseOrderByCreatedAtDesc(User user, String type);
}
