package com.gaya.empmsbackend.service;

import com.gaya.empmsbackend.dto.DashboardDto;
import com.gaya.empmsbackend.dto.DashboardStatsDto;
import com.gaya.empmsbackend.dto.EmployeeDto;
import com.gaya.empmsbackend.dto.ReportingManagerDto;
import com.gaya.empmsbackend.entity.AttendanceStatus;
import com.gaya.empmsbackend.entity.Employee;
import com.gaya.empmsbackend.entity.LeaveStatus;
import com.gaya.empmsbackend.entity.Role;
import com.gaya.empmsbackend.repository.AttendanceRepository;
import com.gaya.empmsbackend.repository.EmployeeRepository;
import com.gaya.empmsbackend.repository.LeaveRequestRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.temporal.TemporalAdjusters;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private EmployeeRepository employeeRepository;
    private LeaveRequestRepository leaveRequestRepository;
    private AttendanceRepository attendanceRepository;
    private EmployeeService employeeService;

    @Value("${attendance.allowed-checkin-time}")
    private LocalTime allowedCheckIn;
    @Value("${leave.total-annual-leaves}")
    private int allocatedLeave;

    @Override
    public DashboardStatsDto getStats(String username) {
        Employee employee = employeeRepository.findByUsername(username)
                .orElseThrow(()-> new UsernameNotFoundException("Username "+ username + "is not found."));
        Long id = employee.getId();

        LocalDate today = LocalDate.now();
        LocalDate monthStart = today.withDayOfMonth(1);
        LocalDate monthEnd = today.withDayOfMonth(today.lengthOfMonth());
        LocalDate yearStart = today.withDayOfYear(1);
        LocalDate yearEnd = today.with(TemporalAdjusters.lastDayOfYear());

        int leaveTaken = leaveRequestRepository.totalLeaveTaken(id, yearStart, yearEnd);
        long present = attendanceRepository.countByEmployeeIdAndStatusAndDateBetween(id, AttendanceStatus.PRESENT, monthStart, monthEnd);
        long pendingRequests = leaveRequestRepository.countByEmployeeIdAndStatus(id, LeaveStatus.PENDING);
        long late = attendanceRepository.countByEmployeeIdAndDateBetweenAndCheckInAfter(id, monthStart, monthEnd, allowedCheckIn);

        return new DashboardStatsDto(allocatedLeave-leaveTaken,allocatedLeave, present, pendingRequests, late);
    }

    @Override
    public ReportingManagerDto getReportingManager(String username) {
        Employee employee = employeeRepository.findByUsername(username)
                .orElseThrow(()-> new UsernameNotFoundException("Username "+ username + "is not found."));
        Employee manager = employee.getManager();
        if(manager==null){
            return null;
        }

        return ReportingManagerDto.builder()
                .id(manager.getId())
                .firstName(manager.getFirstName())
                .lastName(manager.getLastName())
                .email(manager.getEmail())
                .designation(manager.getDesignation())
                .build();
    }

    @Override
    public DashboardDto getDashboard(String username){
        Employee employee = employeeRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException(
                        "User not found: " + username
                ));

        DashboardStatsDto stats = getStats(username);

        ReportingManagerDto manager = getReportingManager(username);

        List<EmployeeDto> teammates = employeeService.getDashboardTeam(username);

        Set<String> roles = employee.getRoles().stream().map(Role::getName).collect(Collectors.toSet());

        return DashboardDto.builder()
                .firstName(employee.getFirstName())
                .lastName(employee.getLastName())
                .roles(roles)
                .stats(stats)
                .manager(manager)
                .teammates(teammates)
                .build();
    }

}
