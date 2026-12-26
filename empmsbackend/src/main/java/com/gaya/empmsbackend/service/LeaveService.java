package com.gaya.empmsbackend.service;

import com.gaya.empmsbackend.dto.*;

import java.time.LocalDate;
import java.util.List;

public interface LeaveService {
    void applyForLeave(String username, LeaveApplicationRequestDto request);
    int calculateWorkingDays(LocalDate startDate, LocalDate endDate);
    List<LeaveRequestDto> getLeaveHistory(String username);
    LeaveBalanceDto getLeaveBalance(String username);
    List<ManagerLeaveApprovalDto> getPendingLeaves(String managerUsername);
    void updateLeaveStatus(String managerUsername, Long leaveId, LeaveStatusUpdateDto request);
}
