package com.Project.lms_backend.controller;
 
import com.Project.lms_backend.dto.LoanProductRequest;
import com.Project.lms_backend.dto.LoanProductResponse;
import com.Project.lms_backend.model.LoanProduct;
import com.Project.lms_backend.repository.LoanProductRepository;
import com.Project.lms_backend.service.LoanProductService;
 
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
 
import java.util.List;
 
@CrossOrigin
@RestController
@RequestMapping("/api/admin/loan-products")
public class LoanProductController {
 
    @Autowired
    private LoanProductService loanProductService;
 
    @Autowired
    private LoanProductRepository loanProductRepository;
 
    // ✅ Get all products (DTO response for admin panel)
    @GetMapping("/all")
    public List<LoanProductResponse> getAllProducts() {
        return loanProductService.getAllProducts();
    }
 
    // ✅ Create using DTO (admin flow)
    @PostMapping
    public String createProduct(@RequestBody LoanProductRequest request) {
        loanProductService.createProduct(request);
        return "Loan product added successfully.";
    }
 
    // ✅ Update using DTO
    @PutMapping("/{id}")
    public String updateProduct(@PathVariable Long id, @RequestBody LoanProductRequest request) {
        loanProductService.updateProduct(id, request);
        return "Loan product updated successfully.";
    }
 
    // ✅ Delete product
    @DeleteMapping("/{id}")
    public String deleteProduct(@PathVariable Long id) {
        loanProductService.deleteProduct(id);
        return "Loan product deleted successfully.";
    }
 
    // ✅ (Optional) Add product directly with entity (used only for internal/testing)
    @PostMapping("/create")
    public LoanProduct createLoanProduct(@RequestBody LoanProduct loanProduct) {
        return loanProductRepository.save(loanProduct);
    }
 
    // ✅ Get all loan products directly from DB (for frontend use, like borrower view)
    @GetMapping
    public List<LoanProduct> getAllLoanProducts() {
        return loanProductRepository.findAll();
    }
}