package com.trumio.dto;

public class JwtResponse {
    private String token;
    private String role;
    public JwtResponse(String token2, String role2) {
		// TODO Auto-generated constructor stub
	}
    public String getToken() {
        return token;
    }

    public String getRole() {
        return role;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
