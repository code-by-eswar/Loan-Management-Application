package com.Project.lms_backend.service;

import com.Project.lms_backend.model.AuditLog;
import com.Project.lms_backend.model.Loan;
import com.Project.lms_backend.model.User;
import com.Project.lms_backend.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuditLogService {
    @Autowired
    private AuditLogRepository auditLogRepository;

    @Transactional
    public void logAction(AuditLog.Action action, User user, Loan loan, String notes) {
        if (action == null || user == null || loan == null) {
            throw new IllegalArgumentException("AuditLog requires non-null action, user, and loan.");
        }
        AuditLog log = AuditLog.builder()
                .action(action)
                .user(user)
                .loan(loan)
                .notes(notes)
                .timestamp(java.time.LocalDateTime.now())
                .build();
        auditLogRepository.save(log);
    }

        // Fetch all audit logs
        public java.util.List<AuditLog> getAllLogs() {
            return auditLogRepository.findAll();
        }
}
