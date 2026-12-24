package com.gaya.empmsbackend.service;

import com.gaya.empmsbackend.dto.LeaveApplicationRequestDto;
import com.gaya.empmsbackend.dto.LeaveBalanceDto;
import com.gaya.empmsbackend.dto.LeaveRequestDto;
import com.gaya.empmsbackend.entity.LeaveRequest;
import java.time.LocalDate;
import java.util.List;

public interface LeaveService {
    void applyForLeave(String username, LeaveApplicationRequestDto request);
    int calculateWorkingDays(LocalDate startDate, LocalDate endDate);
    List<LeaveRequestDto> getLeaveHistory(String username);
    LeaveBalanceDto getLeaveBalance(String username);
}
