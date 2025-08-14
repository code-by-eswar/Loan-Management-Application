package com.Project.lms_backend.dto;

import java.time.LocalDate;

import com.Project.lms_backend.model.Emi;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class EmiResponse {
    private Long id;
    private Long loanId;
    private LocalDate dueDate;
    private Double amount;
    private Emi.Status status;
    private LocalDate paidAt;
}