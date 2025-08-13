package com.Project.lms_backend.controller;

import com.Project.lms_backend.service.DocumentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/user/documents")
@CrossOrigin
public class DocumentController {

    @Autowired
    private DocumentService documentService;

    @GetMapping("/sanction-letter/{loanId}")
public ResponseEntity<byte[]> downloadSanctionLetter(@PathVariable Long loanId) {
    try {
        byte[] pdfBytes = documentService.generateSanctionLetter(loanId);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=sanction_letter_" + loanId + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfBytes);

    } catch (Exception e) {
        e.printStackTrace(); // <--- Add this line to see stack trace in backend logs
        return ResponseEntity.badRequest().body(null);
    }
}

}
