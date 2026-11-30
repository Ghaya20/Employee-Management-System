package com.gaya.empmsbackend.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ReportingManagerDto {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String designation;
}
