package com.Project.lms_backend.controller;

import com.Project.lms_backend.model.LoanProduct;
import com.Project.lms_backend.repository.LoanProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/loan-products")
public class LoanProductController {

    @Autowired
    private LoanProductRepository loanProductRepository;

    // ✅ Add a loan product
    @PostMapping("/create")
    public LoanProduct createLoanProduct(@RequestBody LoanProduct loanProduct) {
        return loanProductRepository.save(loanProduct);
    }

    // ✅ List all loan products (to display on frontend)
    @GetMapping
    public List<LoanProduct> getAllLoanProducts() {
        return loanProductRepository.findAll();
    }
}
