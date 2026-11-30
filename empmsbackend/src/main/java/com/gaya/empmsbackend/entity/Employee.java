package com.gaya.empmsbackend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Builder
@Table(name="employees")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "first_name")
    private String firstName;
    @Column(name = "last_name")
    private String lastName;
    @Column(name = "email", nullable = false, unique = true)
    private String email;
    @Column(name = "designation", nullable = false)
    private String designation;
    @Column(name = "phone")
    private String phone;
    @Column(name = "joiningDate")
    private LocalDateTime joiningDate;
    @Column(name = "profileImageUrl", length = 500)
    private String profileImageUrl;

    private LocalDateTime checkTokensValidAfter;

    @Column(name = "username")
    private String username;
    @Column(name = "password")
    private String password;

    @ManyToOne
    @JoinColumn(name = "manager_id")
    //spring automatically creates a column named manager_id and join the tables
    private Employee manager;

    @OneToMany(mappedBy = "manager")
    private List<Employee> directReports;

    @ManyToMany(fetch = FetchType.EAGER, cascade = {CascadeType.MERGE, CascadeType.PERSIST})
    private Set<Role> roles = new HashSet<>();
}
