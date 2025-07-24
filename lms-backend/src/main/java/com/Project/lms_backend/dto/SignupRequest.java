package com.Project.lms_backend.dto;

import lombok.Data;

@Data
public class SignupRequest {
    private String name;
    private String email;
    private String password;
    private String role; // input as string, convert to enum in service
}
