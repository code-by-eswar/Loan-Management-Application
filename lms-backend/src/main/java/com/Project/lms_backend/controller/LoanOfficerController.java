package com.Project.lms_backend.controller;

import com.Project.lms_backend.dto.OfficerReviewRequest;
import com.Project.lms_backend.model.Loan;
import com.Project.lms_backend.service.LoanService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/officer")
public class LoanOfficerController {

    @Autowired
    private LoanService loanService;

    // View ALL the loan applications (reviewed + not reviewed)
    @GetMapping("/loans")
    public ResponseEntity<List<Loan>> getAllLoans() {
        return ResponseEntity.ok(loanService.getAllLoans());
    }

    // Officer reviews a loan (adds remark and reviewer name)
   @PutMapping("/review/{id}")
public ResponseEntity<String> reviewLoan(
        @PathVariable Long id,
        @RequestBody OfficerReviewRequest request) {

    // 🔧 Pass each field individually
    loanService.reviewLoan(id, request.getRemark(), request.getReviewedBy());

    return ResponseEntity.ok("Loan reviewed successfully");
}

}