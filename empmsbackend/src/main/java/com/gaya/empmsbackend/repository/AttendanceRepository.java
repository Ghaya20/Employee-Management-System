package com.gaya.empmsbackend.repository;

import com.gaya.empmsbackend.entity.Attendance;
import com.gaya.empmsbackend.entity.AttendanceStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

public interface AttendanceRepository extends JpaRepository<Attendance,Long > {
    long countByEmployeeIdAndStatusAndDateBetween(Long employeeId, AttendanceStatus status, LocalDate from, LocalDate to);

    long countByEmployeeIdAndDateBetweenAndCheckInAfter(Long employeeId, LocalDate from, LocalDate to, LocalTime allowedTime);
}
