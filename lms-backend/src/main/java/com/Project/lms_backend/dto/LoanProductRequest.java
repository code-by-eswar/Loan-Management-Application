package com.Project.lms_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LoanProductRequest {
    private String name;
    private double interestRate;
    private int tenureMonths;
    private double minAmount;
    private double maxAmount;
}