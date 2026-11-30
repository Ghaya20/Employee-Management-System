package com.gaya.empmsbackend.service;

import com.gaya.empmsbackend.dto.DashboardDto;
import com.gaya.empmsbackend.dto.DashboardStatsDto;
import com.gaya.empmsbackend.dto.EmployeeDto;
import com.gaya.empmsbackend.dto.ReportingManagerDto;

import java.util.List;

public interface DashboardService {
    DashboardStatsDto getStats(String username);
    ReportingManagerDto getReportingManager(String username);
    DashboardDto getDashboard(String username);
}

