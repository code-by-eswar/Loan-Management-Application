package com.Project.lms_backend.service;

import com.Project.lms_backend.dto.SignupRequest;
import com.Project.lms_backend.dto.LoginRequest;
import com.Project.lms_backend.model.Role;
import com.Project.lms_backend.model.User;
import com.Project.lms_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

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

        if (role == Role.ADMIN && userRepository.existsByRole(Role.ADMIN)) {
            return "Only one admin is allowed in the system.";
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(hashPassword(request.getPassword())); // hash inline
        user.setRole(role);

        userRepository.save(user);
        return "User registered successfully.";
    }

    public String login(LoginRequest request) {
        Optional<User> optionalUser = userRepository.findByEmail(request.getEmail());
        if (optionalUser.isEmpty()) {
            return "User not found.";
        }

        User user = optionalUser.get();
        if (!hashPassword(request.getPassword()).equals(user.getPassword())) {
            return "Invalid credentials.";
        }

        return "Login successful.";
    }

    // 🔐 Inline SHA-256 hashing function
    private String hashPassword(String password) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] encoded = digest.digest(password.getBytes(StandardCharsets.UTF_8));
            StringBuilder hex = new StringBuilder();
            for (byte b : encoded) {
                hex.append(String.format("%02x", b));
            }
            return hex.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Password hashing failed", e);
        }
    }
}

<<<<<<< HEAD
role = Role.valueOf(request.getRole().toUpperCase());


