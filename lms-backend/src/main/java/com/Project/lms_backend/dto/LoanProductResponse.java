package com.Project.lms_backend.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LoanProductResponse {
    private Long id;
    private String name;
    private double interestRate;
    private int tenureMonths;
    private double minAmount;
    private double maxAmount;
}
