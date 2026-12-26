package com.gaya.empmsbackend.dto;

import com.gaya.empmsbackend.entity.LeaveStatus;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class LeaveStatusUpdateDto {
    private LeaveStatus leaveStatus;
}
