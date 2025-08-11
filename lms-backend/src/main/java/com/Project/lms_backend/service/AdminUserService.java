package com.Project.lms_backend.service;

import com.Project.lms_backend.dto.UserDTO;
import com.Project.lms_backend.model.Role;
import com.Project.lms_backend.model.User;
import com.Project.lms_backend.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminUserService {

    @Autowired
    private UserRepository userRepository;

    public List<UserDTO> getUsersByRole(String roleStr) {
        Role role;
        try {
            role = Role.valueOf(roleStr.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid role: " + roleStr);
        }

        List<User> users = userRepository.findByRole(role);

        return users.stream()
                .map(user -> new UserDTO(
                        user.getId(),
                        user.getName(),
                        user.getEmail(),
                        user.getRole().toString()))
                .collect(Collectors.toList());
    }
}
