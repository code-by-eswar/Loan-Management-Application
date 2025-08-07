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
      // ✅ 3. Officer: Get all loans
    public List<Loan> getAllLoans() {
        return loanRepository.findAll();
    }
 
    // ✅ 4. Officer: Review a loan
    public void reviewLoan(Long loanId, String remark, String reviewedByEmail) {
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        User officer = userRepository.findByEmail(reviewedByEmail)
                .orElseThrow(() -> new RuntimeException("Officer not found"));

        loan.setOfficerRemark(remark);
        loan.setReviewedBy(officer);
        loan.setOfficerReviewed(true);
        loan.setStatus(LoanStatus.REVIEWED); // <-- Ensure status is updated

        loanRepository.save(loan);
    }

   

    // ✅ 5. Admin: Get all loans with user info
    public List<Loan> getAllLoansWithUserDetails() {
        return loanRepository.findAll(); // includes user and product via JPA
    }
 
    // ✅ 6. Admin: Approve loan
    public boolean approveLoan(Long loanId) {
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found"));
 
        if (!loan.isOfficerReviewed()) {
            return false;
        }
 
        loan.setStatus(LoanStatus.APPROVED);
        loanRepository.save(loan);
        return true;
    }
 
    // ✅ 7. Admin: Reject loan
    public boolean rejectLoan(Long loanId) {
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found"));
 
        if (!loan.isOfficerReviewed()) {
            return false;
        }
 
        loan.setStatus(LoanStatus.REJECTED);
        loanRepository.save(loan);
        return true;
    }
}