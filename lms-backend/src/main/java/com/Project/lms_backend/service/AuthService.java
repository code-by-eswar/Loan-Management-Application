package com.Project.lms_backend.service;

import com.Project.lms_backend.dto.LoginRequest;
import com.Project.lms_backend.dto.OtpRequest;
import com.Project.lms_backend.dto.SignupRequest;
import com.Project.lms_backend.model.Role;
import com.Project.lms_backend.model.User;
import com.Project.lms_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private OtpService otpService;

    @Autowired
    private EmailService emailService;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    // === SIGNUP ===
    public String registerUser(SignupRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return "Email is already registered.";
        }

        Role role;
        try {
            role = Role.valueOf(request.getRole().toUpperCase());
        } catch (IllegalArgumentException e) {
            return "Invalid role. Allowed roles: ADMIN, OFFICER, BORROWER.";
        }

        // ✅ Restrict OFFICER emails
        if (role == Role.OFFICER &&
                !(request.getEmail().endsWith("@bank.com") || request.getEmail().endsWith("@gov.in"))) {
            return "OFFICER registration allowed only with @bank.com or @gov.in email.";
        }

        // ✅ Allow only one ADMIN
        if (role == Role.ADMIN && userRepository.existsByRole(Role.ADMIN)) {
            return "Only one admin is allowed in the system.";
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);

        userRepository.save(user);
        return "User registered successfully.";
    }