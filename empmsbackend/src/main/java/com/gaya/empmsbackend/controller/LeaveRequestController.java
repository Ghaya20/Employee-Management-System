package com.gaya.empmsbackend.controller;

import com.gaya.empmsbackend.dto.*;
import com.gaya.empmsbackend.service.LeaveService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@CrossOrigin("http://localhost:5173")
@RequestMapping("/api/leaves")
public class LeaveRequestController {

    private LeaveService leaveService;

    @GetMapping("/balance")
    public ResponseEntity<LeaveBalanceDto> getLeaveBalance(Authentication authentication){
        LeaveBalanceDto leaveBalanceDto =  leaveService.getLeaveBalance(authentication.getName());
        return new ResponseEntity<>(leaveBalanceDto, HttpStatus.OK);
    }

    @GetMapping("/my-leave-history")
    public ResponseEntity<List<LeaveRequestDto>> getMyLeaveHistory(Authentication authentication){
        List<LeaveRequestDto> leaveHistory = leaveService.getLeaveHistory(authentication.getName());
        return new ResponseEntity<>(leaveHistory, HttpStatus.OK);
    }

    @PostMapping("/apply-leave")
    public ResponseEntity<String> applyForLeave(Authentication authentication, @RequestBody LeaveApplicationRequestDto leaveApplicationRequestDto){
        leaveService.applyForLeave(authentication.getName(), leaveApplicationRequestDto);
        return new ResponseEntity<>("Leave application submitted successfully", HttpStatus.CREATED);
    }

    @GetMapping("/manager/pending")
    public ResponseEntity<List<ManagerLeaveApprovalDto>> getPendingLeaves(Authentication authentication) {
        List<ManagerLeaveApprovalDto> pendingLeaves = leaveService.getPendingLeaves(authentication.getName());
        return new ResponseEntity<>(pendingLeaves, HttpStatus.OK);
    }

    @PutMapping("/manager/pending/{leaveId}")
    public ResponseEntity<String> updateLeaveStatus(Authentication authentication, @PathVariable("leaveId") Long leaveId, @RequestBody LeaveStatusUpdateDto request){
        String username = authentication.getName();
        leaveService.updateLeaveStatus(username, leaveId, request);
        return ResponseEntity.ok("Leave status updated successfully");
    }

}
