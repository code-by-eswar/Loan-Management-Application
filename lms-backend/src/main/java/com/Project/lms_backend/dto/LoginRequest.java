package com.Project.lms_backend.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String email;
    private String password;
    private String role; // Optional if you're enforcing role match during login
}