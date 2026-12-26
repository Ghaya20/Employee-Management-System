package com.gaya.empmsbackend.dto;

import com.gaya.empmsbackend.entity.LeaveType;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ManagerLeaveApprovalDto {

    private Long id;
    private String employeeName;
    private String employeeDesignation;
    private LeaveType leaveType;
    private LocalDate startDate;
    private LocalDate endDate;
    private int days;
    private String reason;
}
