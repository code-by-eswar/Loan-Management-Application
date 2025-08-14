package com.Project.lms_backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Project.lms_backend.dto.EmiResponse;
import com.Project.lms_backend.service.EmiService;

@RestController
@RequestMapping("/api/user/emis")
public class EmiController {

    @Autowired
    private EmiService emiService;

    @GetMapping("/user/{userId}")
    public List<EmiResponse> getEmisByUserId(@PathVariable Long userId) {
        return emiService.getEmisByUserId(userId);
    }
}