package com.Project.lms_backend.config;

import com.Project.lms_backend.Security.filter.JwtAuthorizationFilter;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.security.core.authority.SimpleGrantedAuthority;


@Configuration
public class SecurityConfig {

    @Autowired
    private JwtAuthorizationFilter jwtAuthorizationFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .cors().and()
            .csrf().disable()
            .authorizeHttpRequests(auth -> auth
                // ✅ Public endpoints (login, register, OTP, etc.)
                .requestMatchers("/api/auth/**").permitAll()

                //public endpoints for support requests
                .requestMatchers("/api/support/**").permitAll()

                // ✅ BORROWER-only route
                .requestMatchers("/api/user/loan/apply").hasRole("BORROWER")

                // ✅ OFFICER-only routes
                .requestMatchers("/api/officer/**").hasRole("OFFICER")

                // ✅ ADMIN-only routes
                .requestMatchers("/api/admin/loan-products/**").hasRole("ADMIN")

                // ✅ All authenticated users (user dashboard, loan status, etc.)
                .requestMatchers("/api/user/**").authenticated()

                // ✅ Fallback: any other request must be authenticated
                .anyRequest().authenticated()
            )
            .sessionManagement(sess -> sess
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            .addFilterBefore(jwtAuthorizationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
