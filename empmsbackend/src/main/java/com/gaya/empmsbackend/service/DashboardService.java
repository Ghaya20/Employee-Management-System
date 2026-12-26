package com.gaya.empmsbackend.service;

import com.gaya.empmsbackend.dto.*;
import com.gaya.empmsbackend.entity.Employee;

import java.util.List;

public interface DashboardService {
    DashboardStatsDto getStats(String username);
    ReportingManagerDto getReportingManager(Employee employee);
    List<ManagerLeaveApprovalDto> getPendingLeaveRequests(Employee employee);
    DashboardDto getDashboard(String username);
    boolean isManager(Employee employee);
}

