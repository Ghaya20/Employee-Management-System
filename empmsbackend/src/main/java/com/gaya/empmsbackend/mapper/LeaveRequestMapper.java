package com.gaya.empmsbackend.mapper;

import com.gaya.empmsbackend.dto.LeaveRequestDto;
import com.gaya.empmsbackend.entity.LeaveRequest;

public class LeaveRequestMapper {
    public static LeaveRequestDto mapToLeaveRequestDto(LeaveRequest leaveRequest){
        return LeaveRequestDto.builder()
                .id(leaveRequest.getId())
                .leaveType(leaveRequest.getLeaveType())
                .startDate(leaveRequest.getStartDate())
                .endDate(leaveRequest.getEndDate())
                .days(leaveRequest.getDays())
                .leaveStatus(leaveRequest.getStatus())
                .reason(leaveRequest.getReason())
                .appliedDate(leaveRequest.getAppliedDate())
                .build();
    }
}
