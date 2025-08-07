package com.Project.lms_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Project.lms_backend.dto.LoginRequest;
import com.Project.lms_backend.dto.OtpRequest;
import com.Project.lms_backend.dto.SignupRequest;
import com.Project.lms_backend.service.AuthService;
import com.Project.lms_backend.service.OtpService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000") // Allow frontend dev requests
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private OtpService otpService;

    // ✅ Signup: Name, Email, Password, Role
    @PostMapping("/signup")
    public ResponseEntity<String> registerUser(@RequestBody SignupRequest request) {
        String response = authService.registerUser(request);
        return ResponseEntity.ok(response);
    }

    // ✅ Step 1 Login: Validate email + password + role, then send OTP
    @PostMapping("/signin")
    public ResponseEntity<String> loginUser(@RequestBody LoginRequest request) {
        String result = authService.loginWithOtp(request);

        if (!result.contains("OTP sent")) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
        }

        return ResponseEntity.ok(result);
    }

    // ✅ Step 2 Login: Verify OTP
    @PostMapping("/verify-otp")
    public ResponseEntity<String> verifyOtp(@RequestBody OtpRequest request) {
        String result = authService.verifyLoginOtp(request);

        if (result == null || result.isEmpty() || result.toLowerCase().contains("invalid") || result.toLowerCase().contains("expired")){
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
        }

        return ResponseEntity.ok(result);
    }
}
