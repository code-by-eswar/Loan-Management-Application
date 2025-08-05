package com.Project.lms_backend.controller;

import com.Project.lms_backend.dto.SupportRequestDto;
import com.Project.lms_backend.service.SupportRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/support")
public class SupportController {

    @Autowired
    private SupportRequestService supportRequestService;

    @PostMapping("/submit")
    public ResponseEntity<String> submitSupportRequest(@RequestBody SupportRequestDto dto) {
        supportRequestService.submitSupportRequest(dto);
        return new ResponseEntity<>("Support request submitted successfully", HttpStatus.OK);
    }
}