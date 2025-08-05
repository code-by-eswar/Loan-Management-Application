package com.Project.lms_backend.service;

import com.Project.lms_backend.dto.LoanProductRequest;
import com.Project.lms_backend.dto.LoanProductResponse;
import com.Project.lms_backend.model.LoanProduct;
import com.Project.lms_backend.repository.LoanProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class LoanProductService {

    @Autowired
    private LoanProductRepository loanProductRepository;

    public List<LoanProductResponse> getAllProducts() {
        return loanProductRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public void createProduct(LoanProductRequest request) {
        LoanProduct product = new LoanProduct();
        product.setName(request.getName());
        product.setInterestRate(request.getInterestRate());
        product.setTenureMonths(request.getTenureMonths());
        product.setMinAmount(request.getMinAmount());
        product.setMaxAmount(request.getMaxAmount());
        loanProductRepository.save(product);
    }

    public void updateProduct(Long id, LoanProductRequest request) {
        LoanProduct product = loanProductRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Loan product not found"));

        product.setName(request.getName());
        product.setInterestRate(request.getInterestRate());
        product.setTenureMonths(request.getTenureMonths());
        product.setMinAmount(request.getMinAmount());
        product.setMaxAmount(request.getMaxAmount());

        loanProductRepository.save(product);
    }

    private LoanProductResponse toResponse(LoanProduct product) {
        return new LoanProductResponse(
                product.getId(),
                product.getName(),
                product.getInterestRate(),
                product.getTenureMonths(),
                product.getMinAmount(),
                product.getMaxAmount()
        );
    }
    public void deleteProduct(Long id) {
        loanProductRepository.deleteById(id);
    }
}
