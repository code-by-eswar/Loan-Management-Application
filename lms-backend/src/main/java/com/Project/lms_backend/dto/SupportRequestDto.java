package com.Project.lms_backend.dto;


import lombok.Data;

@Data
public class SupportRequestDto {
    private String name;
    private String mobile;
    private String email;
    private String query;
}
