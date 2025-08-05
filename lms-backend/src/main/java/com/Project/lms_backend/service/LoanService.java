package com.Project.lms_backend.service;
 
import com.Project.lms_backend.dto.LoanRequest;
import com.Project.lms_backend.dto.LoanResponseDTO;
import com.Project.lms_backend.dto.OfficerReviewRequest;
import com.Project.lms_backend.model.Loan;
import com.Project.lms_backend.model.Loan.LoanStatus;
import com.Project.lms_backend.model.LoanProduct;
import com.Project.lms_backend.model.User;
import com.Project.lms_backend.repository.LoanProductRepository;
import com.Project.lms_backend.repository.LoanRepository;
import com.Project.lms_backend.repository.UserRepository;
 
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
 
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;
 
@Service
public class LoanService {
 
    @Autowired
    private LoanRepository loanRepository;
 
    @Autowired
    private UserRepository userRepository;
 
    @Autowired
    private LoanProductRepository loanProductRepository;
 
  //  Apply for a new loan

public void applyLoan(LoanRequest request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
 
        LoanProduct product = loanProductRepository.findById(request.getProductId())
                .orElseThrow(() -> new IllegalArgumentException("Loan product not found"));
 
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
 
        loanRepository.save(loan);
    }
}
 
