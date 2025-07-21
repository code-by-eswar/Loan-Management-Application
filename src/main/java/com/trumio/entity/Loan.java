package com.trumio.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "loans")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private Long loanProductId;

    private Double amount;

    private String status; // PENDING / APPROVED / REJECTED

    private String purpose;

    private Double interestRate;

    private Long reviewedBy; // Officer ID

    private Long approvedBy; // Admin ID

    private String reason; // for rejection or notes

    private LocalDateTime createdAt;
}
