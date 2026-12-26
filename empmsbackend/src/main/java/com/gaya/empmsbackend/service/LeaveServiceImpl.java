package com.gaya.empmsbackend.service;

import com.gaya.empmsbackend.dto.*;
import com.gaya.empmsbackend.entity.Employee;
import com.gaya.empmsbackend.entity.LeaveRequest;
import com.gaya.empmsbackend.entity.LeaveStatus;
import com.gaya.empmsbackend.entity.LeaveType;
import com.gaya.empmsbackend.exception.ResourceNotFoundException;
import com.gaya.empmsbackend.mapper.LeaveRequestMapper;
import com.gaya.empmsbackend.repository.EmployeeRepository;
import com.gaya.empmsbackend.repository.LeaveRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.TemporalAdjusters;
import java.util.List;

import static java.util.stream.Collectors.toList;

@Service
@RequiredArgsConstructor
public class LeaveServiceImpl implements LeaveService{

    @Value("${leave.total-annual-leaves}")
    private int annualAllocated;
    @Value("${leave.total-casual-leaves}")
    private int casualAllocated;
    @Value("${leave.total-sick-leaves}")
    private int sickAllocated;

    private final EmployeeRepository employeeRepository;
    private final LeaveRequestRepository leaveRequestRepository;


    @Override
    public void applyForLeave(String username, LeaveApplicationRequestDto request) {
        Employee employee = employeeRepository.findByUsername(username).orElseThrow(()-> new UsernameNotFoundException("Username "+username+" is not found"));

        //validation
        if(request==null){
            throw new IllegalArgumentException("Leave Application details are required");
        }
        if(request.getLeaveType()==null){
            throw new IllegalArgumentException("Please select a leave type");
        }
        LocalDate startDate = request.getStartDate();
        LocalDate endDate = request.getEndDate();

        if(startDate==null || endDate==null){
            throw new IllegalArgumentException("Start date and end date are required");
        }
        if(startDate.isBefore(LocalDate.now())){
            throw new IllegalArgumentException("Leave cannot be applied for past dates");
        }

        if(endDate.isBefore(startDate)){
            throw new IllegalArgumentException("End date cannot be before start date");
        }

        //Overlapping applications
        List<LeaveStatus> leaveStatuses = List.of(
                LeaveStatus.PENDING,
                LeaveStatus.APPROVED
        );

        boolean overlapping = leaveRequestRepository.existsByEmployee_IdAndStatusInAndStartDateLessThanEqualAndEndDateGreaterThanEqual(
                employee.getId(),
                leaveStatuses,
                endDate,
                startDate
        );
        if(overlapping){
            throw new IllegalArgumentException("You already have a leave application for these dates");
        }

        int days = calculateWorkingDays(startDate, endDate);
        if(days==0){
            throw new IllegalArgumentException("Please select at least one working day");
        }
        LeaveBalanceDto balanceDto = getLeaveBalance(username);
        int availableDays = switch (request.getLeaveType()){
            case ANNUAL -> balanceDto.getAnnualBalance();
            case CASUAL -> balanceDto.getCasualBalance();
            case SICK ->  balanceDto.getSickBalance();
        };

        if(days > availableDays){
            throw new IllegalArgumentException("Insufficent "+ request.getLeaveType()+ " leave balance. Available days: "+ availableDays);
        }

        LeaveRequest leaveRequest = LeaveRequest.builder()
                .employee(employee)
                .leaveType(request.getLeaveType())
                .startDate(startDate)
                .endDate(endDate)
                .days(days)
                .reason(request.getReason())
                .status(LeaveStatus.PENDING)
                .appliedDate(LocalDateTime.now())
                .build();
        leaveRequestRepository.save(leaveRequest);
    }

    @Override
    public int calculateWorkingDays(LocalDate startDate, LocalDate endDate) {
        int days =0;
        LocalDate currentDate = startDate;
        while(!currentDate.isAfter(endDate)){
            DayOfWeek day = currentDate.getDayOfWeek();
            if(day!= DayOfWeek.SATURDAY && day!= DayOfWeek.SUNDAY){
                days++;
            }
            currentDate = currentDate.plusDays(1);
        }
        return days;
    }

    @Override
    public List<LeaveRequestDto> getLeaveHistory(String username) {
        return leaveRequestRepository.findByEmployee_UsernameOrderByAppliedDateDesc(username)
                .stream()
                .map(LeaveRequestMapper::mapToLeaveRequestDto)
                .toList();
    }

    @Override
    public List<ManagerLeaveApprovalDto> getPendingLeaves(String managerUsername){
        return leaveRequestRepository.findByEmployee_Manager_UsernameAndStatusOrderByAppliedDateDesc(managerUsername, LeaveStatus.PENDING)
                .stream()
                .map(LeaveRequestMapper::mapToManagerLeaveApprovalDto)
                .toList();
    }

    @Override
    public void updateLeaveStatus(String managerUsername, Long id, LeaveStatusUpdateDto request){
        LeaveRequest leaveRequest = leaveRequestRepository.findById(id).orElseThrow(()-> new IllegalArgumentException("This Leave Request wasnt found"));

        //a manager can only approve their own team membs req.
        if(leaveRequest.getEmployee().getManager()==null || !leaveRequest.getEmployee().getManager().getUsername().equals(managerUsername)){
            throw new IllegalArgumentException("You are not authorized to update this leave request");
        }
        //Only pending reqs can be updated
        if(leaveRequest.getStatus() != LeaveStatus.PENDING){
            throw new IllegalArgumentException("This leave request has already been processed");
        }

        //validate req
        if(request==null || request.getLeaveStatus()==null || request.getLeaveStatus()==LeaveStatus.PENDING){
            throw new IllegalArgumentException("Please provide a valid approval or rejection status");
        }

        //Check leaveBalance b4 updating
        if(request.getLeaveStatus()==LeaveStatus.APPROVED){
            LeaveBalanceDto balanceDto = getLeaveBalance(leaveRequest.getEmployee().getUsername());
            int availableDays = switch (leaveRequest.getLeaveType()){
                case ANNUAL -> balanceDto.getAnnualBalance();
                case SICK -> balanceDto.getSickBalance();
                case CASUAL -> balanceDto.getCasualBalance();
            };
            if(leaveRequest.getDays()>availableDays){
                throw new IllegalArgumentException("Insufficient leave balance. Available days: "
                        + availableDays);
            }
        }

        leaveRequest.setStatus(request.getLeaveStatus());
        leaveRequestRepository.save(leaveRequest);
    }

    @Override
    public LeaveBalanceDto getLeaveBalance(String username) {
        Employee employee = employeeRepository.findByUsername(username).orElseThrow(()->new UsernameNotFoundException("Username: "+username+" is not found"));

        Long employeeId = employee.getId();
        LocalDate today = LocalDate.now();
        LocalDate yearStart = today.withDayOfYear(1);
        LocalDate yearEnd = today.with(TemporalAdjusters.lastDayOfYear());

        Long annualUsed = leaveRequestRepository.sumOfLeaveDays(employeeId, LeaveType.ANNUAL, LeaveStatus.APPROVED, yearStart, yearEnd);
        Long casualUsed = leaveRequestRepository.sumOfLeaveDays(employeeId, LeaveType.CASUAL, LeaveStatus.APPROVED, yearStart, yearEnd);
        Long sickUsed = leaveRequestRepository.sumOfLeaveDays(employeeId, LeaveType.SICK, LeaveStatus.APPROVED, yearStart, yearEnd);

        return LeaveBalanceDto.builder()
                .annualTotal(annualAllocated)
                .annualUsed(annualUsed.intValue())
                .annualBalance(annualAllocated-annualUsed.intValue())
                .casualTotal(casualAllocated)
                .casualUsed(casualUsed.intValue())
                .casualBalance(casualAllocated-casualUsed.intValue())
                .sickTotal(sickAllocated)
                .sickUsed(sickUsed.intValue())
                .sickBalance(sickAllocated-sickUsed.intValue())
                .build();
    }


}
