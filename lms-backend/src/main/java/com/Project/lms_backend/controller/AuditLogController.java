package com.Project.lms_backend.controller;

import com.Project.lms_backend.model.AuditLog;
import com.Project.lms_backend.service.AuditLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/audit-logs")
public class AuditLogController {

    @Autowired
    private AuditLogService auditLogService;

    @GetMapping
    public ResponseEntity<List<com.Project.lms_backend.dto.AuditLogDTO>> getAllAuditLogs() {
        List<AuditLog> logs = auditLogService.getAllLogs();
        List<com.Project.lms_backend.dto.AuditLogDTO> dtos = logs.stream().map(log ->
            new com.Project.lms_backend.dto.AuditLogDTO(
                log.getId(),
                log.getAction().name(),
                log.getNotes(),
                log.getTimestamp(),
                log.getUser().getId(),
                log.getLoan().getId()
            )
        ).toList();
        return ResponseEntity.ok(dtos);
    }
}
