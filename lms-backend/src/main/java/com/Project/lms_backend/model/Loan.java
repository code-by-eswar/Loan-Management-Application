
package com.Project.lms_backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "loans")
@Data
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // User who applied
    @ManyToOne
    @JoinColumn(name = "user_id", referencedColumnName = "id")
    private User user;

    // Loan product selected
    @ManyToOne
    @JoinColumn(name = "product_id", referencedColumnName = "id")
    private LoanProduct product;

    // Loan details
    @Column(nullable = false)
    private Double amount;

    @Column(name = "term_months")
    private Integer termMonths;

    @Column(name = "interest_rate", nullable = false)
    private Double interestRate;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private LoanStatus status = LoanStatus.PENDING;

    @Column(columnDefinition = "TEXT")
    private String purpose;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    // Officer/Admin who reviewed this loan
    @ManyToOne
    @JoinColumn(name = "reviewed_by", referencedColumnName = "id")
    private User reviewedBy;

    // Reason for rejection (optional)
    @Column(columnDefinition = "TEXT")
    private String reason;

    // ➕ Fields for new flow — user identity info
    private String applicantName;

    private String phoneNumber;

    private String aadhaarNumber;

    private String panNumber;

    private Double monthlyIncome;

    // ➕ Officer review support
    private boolean officerReviewed = false;

    private String officerRemark;

    public enum LoanStatus {
        PENDING,
        REVIEWED,
        APPROVED,
        REJECTED
    }
}
