package com.Project.lms_backend.dto;
 
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
 
@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoanRequest {
 
    private Long productId;          // ID of selected loan product
    private Double amount;           // Loan amount
    private Integer termMonths;      // Tenure in months
    private String purpose;          // Purpose of the loan
 
    private String applicantName;    // Full name of applicant
    private String phoneNumber;      // Mobile number
    private String aadhaarNumber;    // Aadhaar ID
    private String panNumber;        // PAN ID
    private Double monthlyIncome;    // Income to verify eligibility
}
