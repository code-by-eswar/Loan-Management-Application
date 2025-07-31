package com.Project.lms_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Project.lms_backend.Security.util.JwtUtil;
import com.Project.lms_backend.dto.UserProfileResponse;
import com.Project.lms_backend.dto.UserProfileUpdateRequest;
import com.Project.lms_backend.service.UserService;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<UserProfileResponse> getProfile(@RequestHeader("Authorization") String token) {
        String email = jwtUtil.extractEmail(token.replace("Bearer ", ""));
        UserProfileResponse profile = userService.getUserProfile(email);
        return ResponseEntity.ok(profile);
    }
    // used for profile update api
    @PutMapping("/profile")
    public ResponseEntity<String> updateProfile(@RequestHeader("Authorization") String token,
                                                @RequestBody UserProfileUpdateRequest request) {
        String email = jwtUtil.extractEmail(token.replace("Bearer ", ""));
        userService.updateUserProfile(email, request);
        return ResponseEntity.ok("Profile updated successfully");
    }
}
