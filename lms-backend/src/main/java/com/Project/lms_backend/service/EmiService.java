package com.Project.lms_backend.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Project.lms_backend.dto.EmiResponse;
import com.Project.lms_backend.model.Emi;
import com.Project.lms_backend.model.Loan;
import com.Project.lms_backend.model.User;
import com.Project.lms_backend.repository.EmiRepository;
import com.Project.lms_backend.repository.LoanRepository;
import com.Project.lms_backend.repository.UserRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class EmiService {

    @Autowired
    private EmiRepository emiRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private LoanRepository loanRepository;

    public List<EmiResponse> getEmisByUserId(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new EntityNotFoundException("User not found"));

        List<Loan> userLoans = loanRepository.findByUser(user);

        return userLoans.stream()
            .flatMap(loan -> emiRepository.findByLoan(loan).stream())
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }

    private EmiResponse mapToResponse(Emi emi) {
        return new EmiResponse(
                emi.getId(),
                emi.getLoan().getId(), // <-- Make sure this is set!
                emi.getDueDate(),
                emi.getAmount().doubleValue(), // ✅ Convert BigDecimal to Double
                emi.getStatus(),
                emi.getPaidAt() != null ? emi.getPaidAt().toLocalDate() : null // ✅ Convert LocalDateTime to LocalDate
        );
    }
}