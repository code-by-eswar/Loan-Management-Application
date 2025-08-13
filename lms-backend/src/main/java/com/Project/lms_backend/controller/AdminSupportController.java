package com.Project.lms_backend.controller;

import com.Project.lms_backend.model.SupportRequest;
import com.Project.lms_backend.service.SupportRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/support")
public class AdminSupportController {

    @Autowired
    private SupportRequestService supportRequestService;

    // ✅ Get all support requests
    @GetMapping("/all")
    public List<SupportRequest> getAllSupportRequests() {
        return supportRequestService.getAllRequests();
    }

    // ✅ Update status (0 -> Pending, 1 -> Resolved)
    @PutMapping("/{id}/status")
    public ResponseEntity<String> updateStatus(
            @PathVariable Long id,
            @RequestParam int status) {

        supportRequestService.updateStatus(id, status);
        return ResponseEntity.ok("Status updated successfully");
    }
}
