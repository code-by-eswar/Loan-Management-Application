package com.Project.lms_backend.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "loan_products")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LoanProduct {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(name = "interest_rate")
    private double interestRate;

    @Column(name = "tenure_months")
    private int tenureMonths;

    @Column(name = "min_amount")
    private double minAmount;

    @Column(name = "max_amount")
    private double maxAmount;
}
