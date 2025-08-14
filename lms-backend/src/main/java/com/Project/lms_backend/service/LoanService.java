package com.Project.lms_backend.service;
 
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.Project.lms_backend.dto.LoanRequest;
import com.Project.lms_backend.dto.LoanResponseDTO;
import com.Project.lms_backend.model.Loan;
import com.Project.lms_backend.model.Loan.LoanStatus;
import com.Project.lms_backend.model.LoanProduct;
import com.Project.lms_backend.model.User;
import com.Project.lms_backend.repository.LoanProductRepository;
import com.Project.lms_backend.repository.LoanRepository;
import com.Project.lms_backend.repository.UserRepository;
 
@Service
public class LoanService {

    @Autowired
    private com.Project.lms_backend.service.AuditLogService auditLogService;

 
    @Autowired
    private LoanRepository loanRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private LoanProductRepository loanProductRepository;

    @Autowired
    private com.Project.lms_backend.repository.EmiRepository emiRepository;

    // ✅ 1. View all loans for logged-in user
    public List<LoanResponseDTO> getLoansByUserEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
 
        List<Loan> loans = loanRepository.findByUser(user);
 
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd-MM-yyyy");
 
        return loans.stream().map(loan -> {
            LoanResponseDTO dto = new LoanResponseDTO();
            dto.setLoanId(loan.getId());
            dto.setProductName(loan.getProduct().getName());
            dto.setAmount(loan.getAmount());
            dto.setTermMonths(loan.getTermMonths());
            dto.setInterestRate(loan.getInterestRate());
            dto.setStatus(loan.getStatus().name());
            dto.setPurpose(loan.getPurpose());
 
            String formattedDate = loan.getCreatedAt().format(formatter);
            dto.setCreatedAt(formattedDate);
 
            return dto;
        }).collect(Collectors.toList());
    }
 
    // ✅ 2. Apply for a loan
    public void applyLoan(LoanRequest request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
 
        LoanProduct product = loanProductRepository.findById(request.getProductId())
                .orElseThrow(() -> new IllegalArgumentException("Loan product not found"));
 
        // 🔹 Duplicate Loan Check: Prevent applying for same product twice
    boolean exists = loanRepository.existsByUserAndProduct(user, product);
    if (exists) {
        throw new IllegalArgumentException("You have already applied for this loan product.");
    }
        Loan loan = new Loan();
        loan.setUser(user);
        loan.setProduct(product);
        loan.setAmount(request.getAmount());
        loan.setTermMonths(request.getTermMonths());
        loan.setPurpose(request.getPurpose());
        loan.setInterestRate(product.getInterestRate());
 
        loan.setApplicantName(request.getApplicantName());
        loan.setPhoneNumber(request.getPhoneNumber());
        loan.setAadhaarNumber(request.getAadhaarNumber());
        loan.setPanNumber(request.getPanNumber());
        loan.setMonthlyIncome(request.getMonthlyIncome());
 
        loan.setStatus(LoanStatus.PENDING);
        loan.setOfficerReviewed(false);
        loan.setOfficerRemark(null);
 
        loan = loanRepository.save(loan); // assign saved loan with ID
        auditLogService.logAction(
            com.Project.lms_backend.model.AuditLog.Action.APPLIED,
            user,
            loan,
            "Loan applied by user. Purpose: " + request.getPurpose()
        );


    }

      // ✅ 3. Officer: Get all loans
    public List<Loan> getAllLoans() {
        return loanRepository.findAll();
    }
 
    // ✅ 4. Officer: Review a loan
    public void reviewLoan(Long loanId, String remark, String reviewedByEmail) {
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        User officer = userRepository.findByEmail(reviewedByEmail)
                .orElseThrow(() -> new RuntimeException("Officer not found"));

        loan.setOfficerRemark(remark);
        loan.setReviewedBy(officer);
        loan.setOfficerReviewed(true);
        loan.setStatus(LoanStatus.REVIEWED); // <-- Ensure status is updated

        loanRepository.save(loan);

        // Insert audit log entry
        auditLogService.logAction(
            com.Project.lms_backend.model.AuditLog.Action.REVIEWED,
            officer,
            loan,
            "Loan reviewed by officer. Remark: " + remark
        );

       
    }

    /**
     * Calculates the monthly EMI amount using the standard formula:
     * EMI = [P x R x (1+R)^N] / [(1+R)^N-1]
     * P = principal, R = monthly interest rate, N = number of months
     */
    public java.math.BigDecimal calculateEmiAmount(double principal, double annualInterestRate, int tenureMonths) {
        double monthlyRate = annualInterestRate / 12.0 / 100.0;
        if (monthlyRate == 0) {
            // No interest case
            return java.math.BigDecimal.valueOf(principal / tenureMonths).setScale(2, java.math.RoundingMode.HALF_UP);
        }
        double emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
                (Math.pow(1 + monthlyRate, tenureMonths) - 1);
        return java.math.BigDecimal.valueOf(emi).setScale(2, java.math.RoundingMode.HALF_UP);
    }

   

    // ✅ 5. Admin: Get all loans with user info
    public List<Loan> getAllLoansWithUserDetails() {
        return loanRepository.findAll(); // includes user and product via JPA
    }
 
    // ✅ 6. Admin: Approve loan
    public boolean approveLoan(Long loanId, String adminEmail) {
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        if (!loan.isOfficerReviewed()) {
            return false;
        }

        loan.setStatus(LoanStatus.APPROVED);
        loanRepository.save(loan);

          // Generate EMI records for the approved loan
        int tenure = loan.getTermMonths();
        java.math.BigDecimal emiAmount = calculateEmiAmount(loan.getAmount(), loan.getInterestRate(), tenure);
        java.time.LocalDate startDate = java.time.LocalDate.now();
 
        for (int i = 0; i < tenure; i++) {
            com.Project.lms_backend.model.Emi emi = com.Project.lms_backend.model.Emi.builder()
                .loan(loan)
                .amount(emiAmount)
                .dueDate(startDate.plusMonths(i))
                .status(com.Project.lms_backend.model.Emi.Status.DUE)
                .build();
            emiRepository.save(emi);
        }
 

        // Log audit entry for approval
        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new RuntimeException("Admin not found"));
        auditLogService.logAction(
            com.Project.lms_backend.model.AuditLog.Action.APPROVED,
            admin,
            loan,
            "Loan approved by admin."
        );

        return true;
    }
 
    // ✅ 7. Admin: Reject loan
    public boolean rejectLoan(Long loanId, String adminEmail) {
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        if (!loan.isOfficerReviewed()) {
            return false;
        }

        loan.setStatus(LoanStatus.REJECTED);
        loanRepository.save(loan);

        // Log audit entry for rejection
        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new RuntimeException("Admin not found"));
        auditLogService.logAction(
            com.Project.lms_backend.model.AuditLog.Action.REJECTED,
            admin,
            loan,
            "Loan rejected by admin."
        );

        return true;
    }
}