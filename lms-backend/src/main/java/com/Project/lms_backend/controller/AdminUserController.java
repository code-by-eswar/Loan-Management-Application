package com.Project.lms_backend.controller;

import com.Project.lms_backend.dto.UserDTO;
import com.Project.lms_backend.service.AdminUserService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@CrossOrigin(origins = "http://localhost:3000") // Adjust for production
public class AdminUserController {

    @Autowired
    private AdminUserService adminUserService;

    @GetMapping("/role/{role}")
    public List<UserDTO> getUsersByRole(@PathVariable String role) {
        return adminUserService.getUsersByRole(role);
    }
}
