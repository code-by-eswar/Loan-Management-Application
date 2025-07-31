package com.Project.lms_backend.repository;

import com.Project.lms_backend.model.User;
import com.Project.lms_backend.model.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);


    //  Used to enforce "only one admin" rule

    // 🔐 Used to enforce "only one admin" rule

    boolean existsByRole(Role role);
}
