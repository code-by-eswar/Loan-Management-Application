package com.Project.lms_backend.dto;

import lombok.Data;

@Data
public class LoanApplicationDTO {
    private Long productId;
    private String applicantName;
    private String dob;
    private String email;
    private String phoneNumber;
    private String aadhaarNumber;
    private String panNumber;
    private Double monthlyIncome;
    private Double amount;
    private Integer termMonths;
    private String purpose;
}
