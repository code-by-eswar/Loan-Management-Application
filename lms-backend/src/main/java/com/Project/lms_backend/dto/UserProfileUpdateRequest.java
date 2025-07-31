package com.Project.lms_backend.dto;

import lombok.Data;

@Data
public class UserProfileUpdateRequest {
    private String name;
    private String password;
}
