package com.gaya.empmsbackend.dto;

import com.gaya.empmsbackend.entity.Role;
import lombok.*;

import java.time.LocalDateTime;
import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class EmployeeDto {
//  Data Transfer Object - used to transfer data between backend & frontend
    private Long id;
    private String username;
    private String firstName;
    private String lastName;
    private String email;
    private Set<String> roleNames;
    private String designation;
    private String phone;
    private LocalDateTime joiningDate;
    private String profileImageUrl;

    private Long managerId;
    private String managerName;

}
