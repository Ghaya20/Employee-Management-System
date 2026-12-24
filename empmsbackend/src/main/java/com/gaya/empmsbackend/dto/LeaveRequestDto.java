package com.gaya.empmsbackend.dto;

import com.gaya.empmsbackend.entity.LeaveStatus;
import com.gaya.empmsbackend.entity.LeaveType;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class LeaveRequestDto {
    private Long id;
    private LeaveType leaveType;
    private LocalDate startDate;
    private LocalDate endDate;
    private int days;
    private String reason;
    private LeaveStatus leaveStatus;
    private LocalDateTime appliedDate;
}
