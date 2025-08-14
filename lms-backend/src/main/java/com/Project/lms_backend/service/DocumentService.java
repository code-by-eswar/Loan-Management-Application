package com.Project.lms_backend.service;

import com.Project.lms_backend.model.Loan;
import com.Project.lms_backend.repository.LoanRepository;
import org.apache.pdfbox.pdmodel.*;
import org.apache.pdfbox.pdmodel.font.PDType1Font;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;

@Service
public class DocumentService {

    private final LoanRepository loanRepository;

    public DocumentService(LoanRepository loanRepository) {
        this.loanRepository = loanRepository;
    }

    public byte[] generateSanctionLetter(Long loanId) {
        // Fetch loan or throw with detailed message
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found for id: " + loanId));

        // Check loan status
        if (loan.getStatus() != Loan.LoanStatus.APPROVED) {
            throw new RuntimeException("Loan with id " + loanId + " is not approved. Sanction letter unavailable.");
        }

        try (PDDocument document = new PDDocument()) {
            PDPage page = new PDPage();
            document.addPage(page);

            PDPageContentStream contentStream = new PDPageContentStream(document, page);

            // Title
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 18);
            contentStream.beginText();
            contentStream.newLineAtOffset(220, 750);
            contentStream.showText("SANCTION LETTER");
            contentStream.endText();

            // Content lines for the letter
            contentStream.setFont(PDType1Font.HELVETICA, 12);
            String[] lines = {
                    "Date: " + loan.getCreatedAt().toLocalDate(),
                    "",
                    "To,",
                    loan.getApplicantName(),
                    loan.getPhoneNumber(),
                    "",
                    "Subject: Loan Sanction Approval",
                    "",
                    "Dear " + loan.getApplicantName() + ",",
                    "",
                    "We are pleased to inform you that your loan application has been approved.",
                    "Below are the sanctioned details:",
                    "",
                    "Loan Product: " + loan.getProduct().getName(),
                    "Loan Amount: Rs " + loan.getAmount(),
                    "Interest Rate: " + loan.getInterestRate() + "%",
                    "Tenure: " + loan.getTermMonths() + " months",
                    "",
                    "Please note that the repayment schedule will be shared separately.",
                    "",
                    "We thank you for choosing our bank.",
                    "",
                    "Sincerely,",
                    "Loan Approval Department"
            };

            float y = 700;
            for (String line : lines) {
                contentStream.beginText();
                contentStream.newLineAtOffset(50, y);
                contentStream.showText(line);
                contentStream.endText();
                y -= 20;
            }

            contentStream.close();

            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            document.save(baos);
            return baos.toByteArray();

        } catch (IOException e) {
            throw new RuntimeException("Error generating PDF for loan id " + loanId + ": " + e.getMessage());
        }
    }
}
