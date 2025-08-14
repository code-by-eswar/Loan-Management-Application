package com.Project.lms_backend.config;

import com.Project.lms_backend.Security.filter.JwtAuthorizationFilter;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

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

                // ✅ Public endpoints (login, register, OTP, support)
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/support/**").permitAll()

                .requestMatchers("/api/admin/support/**").hasRole("ADMIN")
                .requestMatchers("/api/admin/audit-logs").hasRole("ADMIN")


                // ✅ Borrower: Apply for loan
                .requestMatchers("/api/user/loan/apply").hasRole("BORROWER")

                // ✅ Officer-only routes
                .requestMatchers("/api/officer/**").hasRole("OFFICER")

                // ✅ Allow both ADMIN and BORROWER to view loan products
                .requestMatchers(HttpMethod.GET, "/api/admin/loan-products/all").hasAnyRole("ADMIN", "BORROWER")


                // ✅ Admin-only for audit logs
                .requestMatchers("/api/admin/audit-logs/**").hasRole("ADMIN")

                // ✅ Admin-only for other loan-product management (create, update, delete)
                .requestMatchers("/api/admin/loan-products/**").hasRole("ADMIN")
              .requestMatchers(HttpMethod.GET, "/api/user/documents/sanction-letter/*").hasRole("BORROWER")

                // ✅ User dashboard and features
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
