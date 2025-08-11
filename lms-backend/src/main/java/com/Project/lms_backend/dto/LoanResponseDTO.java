package com.Project.lms_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoanResponseDTO {

    private Long loanId;
    private String productName;
    private Double amount;
    private Integer termMonths;
    private Double interestRate;
    private String status;
    private String purpose;
    private String createdAt;
    

}
