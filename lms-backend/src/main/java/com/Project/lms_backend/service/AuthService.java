package com.Project.lms_backend.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.Project.lms_backend.Security.util.JwtUtil;
import com.Project.lms_backend.dto.LoginRequest;
import com.Project.lms_backend.dto.OtpRequest;
import com.Project.lms_backend.dto.SignupRequest;
import com.Project.lms_backend.model.Role;
import com.Project.lms_backend.model.User;
import com.Project.lms_backend.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private OtpService otpService;

    @Autowired
    private EmailService emailService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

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

        // Restrict OFFICER emails
        if (role == Role.OFFICER &&
                !(request.getEmail().endsWith("@bank.com") || request.getEmail().endsWith("@gov.in"))) {
            return "OFFICER registration allowed only with @bank.com or @gov.in email.";
        }

           if (role == Role.OFFICER && !request.getEmail().toLowerCase().endsWith(".officer@gmail.com")) {

        if (role == Role.OFFICER && !request.getEmail().toLowerCase().endsWith(".officer@gmail.com")) {
    return "You are not authorized to register as a Loan Officer.";
}

        // Allow only one ADMIN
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

    // === LOGIN STEP-1: Email + Password + Role ===
    public String loginWithOtp(LoginRequest request) {
        Optional<User> optionalUser = userRepository.findByEmail(request.getEmail());
        if (optionalUser.isEmpty()) {
            return "User not found.";
        }

        User user = optionalUser.get();

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return "Invalid password.";
        }

        if (!user.getRole().name().equalsIgnoreCase(request.getRole())) {
            return "Role mismatch.";
        }

        String otpCode = otpService.generateAndSaveOtp(user, "LOGIN_VERIFICATION");
        emailService.sendOtpEmail(user.getEmail(), otpCode);

        return "OTP sent to your registered email.";
    }

    // === LOGIN STEP-2: OTP Verification ===
    public String verifyLoginOtp(OtpRequest request) {
        Optional<User> optionalUser = userRepository.findByEmail(request.getEmail());
        if (optionalUser.isEmpty()) {
            return "User not found.";
        }

        User user = optionalUser.get();

        boolean valid = otpService.verifyOtp(user, request.getOtp(), "LOGIN_VERIFICATION");
        if (!valid) {
            return "Invalid or expired OTP.";
        }

        String jwtToken = jwtUtil.generateToken(user);
        return jwtToken;
    }
}
