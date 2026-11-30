package com.gaya.empmsbackend.repository;

import com.gaya.empmsbackend.entity.LeaveRequest;
import com.gaya.empmsbackend.entity.LeaveStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {

    //An Employee's leave applications
    List<LeaveRequest> findByEmplolyee_UsernameOrderByAppliedDesc(String username);

    //Get Pending applications
    List<LeaveRequest> findByEmployee_Manager_UsernameAndStatusOrderByAppliedAtDesc(
            String managerUsername, LeaveStatus status
    );

    //Check overlapping leave applications
    boolean existsByEmployee_IdAndStatusInAndStartDateLessThanEqualAndEndDateLessThanEqual(
            Long employeeId,
            List<LeaveStatus> statuses,
            LocalDate startDate,
            LocalDate endDate
    );

    //Count by status (approved, rejected, pending)
    long countByEmployeeIdAndStatus(Long employeeId, LeaveStatus status);

    //Total Leave taken
    @Query("""
            SELECT COALESCE(SUM(l.days),0) FROM LeaveRequest l
            WHERE l.employee.id = :employeeId AND l.status = :com.gaya.empmsbackend.entity.LeaveStatus.APPROVED
            AND l.startDate >= :yearStart AND l.endDate <= :yearEnd
            """)
    int totalLeaveTaken(@Param("employeeId") Long employeeId,
                        @Param("yearStart") LocalDate yearStart,
                        @Param("yearEnd") LocalDate yearEnd);
}
