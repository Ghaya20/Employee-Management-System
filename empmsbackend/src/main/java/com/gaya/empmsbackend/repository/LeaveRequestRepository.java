package com.gaya.empmsbackend.repository;

import com.gaya.empmsbackend.entity.LeaveRequest;
import com.gaya.empmsbackend.entity.LeaveStatus;
import com.gaya.empmsbackend.entity.LeaveType;
import org.springframework.cglib.core.Local;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {

    //An Employee's leave applications
    List<LeaveRequest> findByEmployee_UsernameOrderByAppliedDateDesc(String username);

    //Get Pending applications for a manager's team
    List<LeaveRequest> findByEmployee_Manager_UsernameAndStatusOrderByAppliedDateDesc(
            String managerUsername, LeaveStatus status
    );

    //Check overlapping leave applications
    boolean existsByEmployee_IdAndStatusInAndStartDateLessThanEqualAndEndDateGreaterThanEqual(
            Long employeeId,
            List<LeaveStatus> statuses,
            LocalDate endDate,
            LocalDate startDate
    );

    //Count by status (approved, rejected, pending)
    long countByEmployeeIdAndStatus(Long employeeId, LeaveStatus status);

    //Total Leave taken
    @Query("""
            SELECT COALESCE(SUM(l.days),0) FROM LeaveRequest l
            WHERE l.employee.id = :employeeId AND l.status = com.gaya.empmsbackend.entity.LeaveStatus.APPROVED
            AND l.startDate >= :yearStart AND l.endDate <= :yearEnd
            """)
    Long totalLeaveTaken(@Param("employeeId") Long employeeId,
                        @Param("yearStart") LocalDate yearStart,
                        @Param("yearEnd") LocalDate yearEnd);

    //to find  the total number of leaves taken from each type
    @Query("""
            Select COALESCE(SUM(l.days),0) FROM LeaveRequest l
            WHERE l.employee.id = :employeeId
            AND l.leaveType = :leaveType
            AND l.status = :status
            AND l.startDate >= :yearStart
            AND l.endDate <= :yearEnd
            """)
    Long sumOfLeaveDays(
            @Param("employeeId") Long employeeId,
            @Param("leaveType")LeaveType leaveType,
            @Param("status") LeaveStatus status,
            @Param("yearStart") LocalDate yearStart,
            @Param("yearEnd")LocalDate yearEnd
            );
}
