package com.Project.lms_backend.service;

import com.Project.lms_backend.dto.SupportRequestDto;
import com.Project.lms_backend.model.SupportRequest;
import com.Project.lms_backend.repository.SupportRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SupportRequestService {

    @Autowired
    private SupportRequestRepository repository;

    public void submitSupportRequest(SupportRequestDto dto) {
        SupportRequest request = new SupportRequest();
        request.setName(dto.getName());
        request.setMobile(dto.getMobile());
        request.setEmail(dto.getEmail());
        request.setQuery(dto.getQuery());
        repository.save(request);
    }
}
