package com.Project.lms_backend.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "support_requests")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SupportRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String mobile;
    private String email;

    @Column(length = 1000)
    private String query;

     private Integer status; // 0 = Pending, 1 = Resolved, etc.


}
