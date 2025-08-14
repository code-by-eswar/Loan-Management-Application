package com.Project.lms_backend.service;

import com.Project.lms_backend.dto.SupportRequestDto;
import com.Project.lms_backend.model.SupportRequest;
import com.Project.lms_backend.repository.SupportRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SupportRequestService {

    @Autowired
    private SupportRequestRepository repository;

    // ✅ User submits new support request
    public void submitSupportRequest(SupportRequestDto dto) {
        SupportRequest request = new SupportRequest();
        request.setName(dto.getName());
        request.setMobile(dto.getMobile());
        request.setEmail(dto.getEmail());
        request.setQuery(dto.getQuery());
        request.setStatus(0); // Default Pending
        repository.save(request);
    }

    // ✅ Admin: Get all support requests
    public List<SupportRequest> getAllRequests() {
        return repository.findAll();
    }

    // ✅ Admin: Update request status
    public void updateStatus(Long id, int status) {
        SupportRequest request = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Support request not found"));

        request.setStatus(status); // 0 = Pending, 1 = Resolved
        repository.save(request);
    }
}
