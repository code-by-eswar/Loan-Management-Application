package com.Project.lms_backend.controller;
 
import com.Project.lms_backend.dto.LoanRequest;
import com.Project.lms_backend.dto.LoanResponseDTO;
import com.Project.lms_backend.service.LoanService;
 
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
 
import java.security.Principal;
import java.util.List;




// ✅ 2. Apply for a new loan
    @PostMapping("/loan/apply")
    public ResponseEntity<String> applyLoan(@RequestBody LoanRequest request, Principal principal) {
        String userEmail = principal.getName();  // From JWT token
        loanService.applyLoan(request, userEmail);
        return ResponseEntity.ok("Loan application submitted successfully.");
    }