package com.gaya.empmsbackend.dto;

import com.gaya.empmsbackend.entity.Role;
import lombok.*;

import java.util.List;
import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DashboardDto {

    private String firstName;
    private String lastName;
    private Set<String> roles;
    private DashboardStatsDto stats;
    private ReportingManagerDto manager;
    private List<EmployeeDto> teammates;
    private List<ManagerLeaveApprovalDto> pendingLeaveRequests;
}
