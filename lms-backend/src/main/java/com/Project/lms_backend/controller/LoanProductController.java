package com.Project.lms_backend.controller;


import com.Project.lms_backend.dto.LoanProductRequest;
import com.Project.lms_backend.dto.LoanProductResponse;
import com.Project.lms_backend.service.LoanProductService;

import com.Project.lms_backend.model.LoanProduct;
import com.Project.lms_backend.repository.LoanProductRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@CrossOrigin

@RestController
@RequestMapping("/api/admin/loan-products")
public class LoanProductController {


    private LoanProductService loanProductService;

    @GetMapping
    public List<LoanProductResponse> getAllProducts() {
        return loanProductService.getAllProducts();
    }

    @PostMapping
    public String createProduct(@RequestBody LoanProductRequest request) {
        loanProductService.createProduct(request);
        return "Loan product added successfully.";
    }

    @PutMapping("/{id}")
    public String updateProduct(@PathVariable Long id, @RequestBody LoanProductRequest request) {
        loanProductService.updateProduct(id, request);
        return "Loan product updated successfully.";
    }
    @DeleteMapping("/{id}")
    public String deleteProduct(@PathVariable Long id) {
        loanProductService.deleteProduct(id);
        return "Loan product deleted successfully.";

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
