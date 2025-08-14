package com.Project.lms_backend.controller;

import com.Project.lms_backend.model.Loan;
import com.Project.lms_backend.service.LoanService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private LoanService loanService;

    // ✅ 1. Get all loans (including user info)
    @GetMapping("/loans")
    public ResponseEntity<List<Loan>> getAllLoansWithUserDetails() {
        return ResponseEntity.ok(loanService.getAllLoansWithUserDetails());
    }

    // ✅ 2. Approve a loan (only after Officer review)
    @PutMapping("/approve/{loanId}")
    public ResponseEntity<String> approveLoan(@PathVariable Long loanId, java.security.Principal principal) {
        String adminEmail = principal.getName();
        boolean approved = loanService.approveLoan(loanId, adminEmail);
        if (approved) {
            return ResponseEntity.ok("Loan approved successfully.");
        } else {
            return ResponseEntity.badRequest().body("Loan cannot be approved. Officer review pending.");
        }
    }

    // ✅ 3. Reject a loan (only after Officer review)
    @PutMapping("/reject/{loanId}")
    public ResponseEntity<String> rejectLoan(@PathVariable Long loanId, java.security.Principal principal) {
        String adminEmail = principal.getName();
        boolean rejected = loanService.rejectLoan(loanId, adminEmail);
        if (rejected) {
            return ResponseEntity.ok("Loan rejected successfully.");
        } else {
            return ResponseEntity.badRequest().body("Loan cannot be rejected. Officer review pending.");
        }
    }
}
