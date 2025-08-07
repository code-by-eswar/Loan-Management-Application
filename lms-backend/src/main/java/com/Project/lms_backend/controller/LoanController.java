package com.Project.lms_backend.controller;


import java.security.Principal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Project.lms_backend.dto.LoanRequest;
import com.Project.lms_backend.dto.LoanResponseDTO;
import com.Project.lms_backend.service.LoanService;

@RestController
@RequestMapping("/api/user")
public class LoanController {

    @Autowired
    private LoanService loanService;

    // ✅ 1. View all loans of the logged-in user
    @GetMapping("/loans")
    public ResponseEntity<List<LoanResponseDTO>> getUserLoans(Principal principal) {
        String userEmail = principal.getName();  // From JWT token
        List<LoanResponseDTO> loans = loanService.getLoansByUserEmail(userEmail);
        return ResponseEntity.ok(loans);
    }

    // ✅ 2. Apply for a new loan
    @PostMapping("/loan/apply")
    public ResponseEntity<String> applyLoan(@RequestBody LoanRequest request, Principal principal) {
        String userEmail = principal.getName();  // From JWT token
        loanService.applyLoan(request, userEmail);
        return ResponseEntity.ok("Loan application submitted successfully.");
    }
}