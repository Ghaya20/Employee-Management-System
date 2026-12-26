
package com.gaya.empmsbackend.dataSeeder;

import com.gaya.empmsbackend.entity.*;
import com.gaya.empmsbackend.repository.EmployeeRepository;
import com.gaya.empmsbackend.repository.LeaveRequestRepository;
import com.gaya.empmsbackend.repository.PasswordResetTokenRepository;
import com.gaya.empmsbackend.repository.RoleRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Set;

@Component
@Transactional
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final EmployeeRepository employeeRepository;
    private final RoleRepository roleRepository;
    private final LeaveRequestRepository leaveRequestRepository;
    private final PasswordEncoder passwordEncoder;
    private final PasswordResetTokenRepository passwordResetTokenRepository;

    @Override
    public void run(String... args) {

        leaveRequestRepository.deleteAll();
        leaveRequestRepository.flush();

        passwordResetTokenRepository.deleteAll();
        passwordResetTokenRepository.flush();

        employeeRepository.deleteAll();
        employeeRepository.flush();

        roleRepository.deleteAll();
        roleRepository.flush();

        // 1. Create roles
        Role adminRole = roleRepository.save(
                Role.builder().name("ADMIN").build()
        );

        Role managerRole = roleRepository.save(
                Role.builder().name("MANAGER").build()
        );

        Role employeeRole = roleRepository.save(
                Role.builder().name("EMPLOYEE").build()
        );

        // 2. Create Admin
        Employee admin = Employee.builder()
                .firstName("Admin")
                .lastName("User")
                .email("admin@company.com")
                .designation("System Administrator")
                .phone("+91 9876543210")
                .joiningDate(LocalDateTime.now())
                .username("admin")
                .password(passwordEncoder.encode("admin123"))
                .roles(Set.of(adminRole))
                .build();

        employeeRepository.save(admin);

        // 3. Create Manager
        Employee manager = Employee.builder()
                .firstName("Gaya")
                .lastName("Lakh")
                .email("gayas.lr.2022@gmail.com")
                .designation("Engineering Manager")
                .phone("+91 9876543211")
                .joiningDate(LocalDateTime.now())
                .username("gayalakh")
                .password(passwordEncoder.encode("Gaya456"))
                .roles(Set.of(managerRole))
                .manager(admin)
                .build();

        employeeRepository.save(manager);

        // 4. Create Employee 1
        Employee employee1 = Employee.builder()
                .firstName("Aswin")
                .lastName("Jar")
                .email("aswin@company.com")
                .designation("Software Engineer")
                .phone("+91 9876543212")
                .joiningDate(LocalDateTime.now())
                .username("aswinjar")
                .password(passwordEncoder.encode("Aswin678"))
                .roles(Set.of(employeeRole))
                .manager(manager)
                .build();

        employeeRepository.save(employee1);

        // 5. Create Employee 2
        Employee employee2 = Employee.builder()
                .firstName("Priya")
                .lastName("Raman")
                .email("priya@company.com")
                .designation("Frontend Developer")
                .phone("+91 9876543213")
                .joiningDate(LocalDateTime.now())
                .username("priyaram")
                .password(passwordEncoder.encode("Priya789"))
                .roles(Set.of(employeeRole))
                .manager(manager)
                .build();

        employeeRepository.save(employee2);

        // 6. Seed leave history
        seedLeaveHistory(employee1, employee2, manager);

        System.out.println("Successfully seeded employees, roles and leave history.");
    }

    private void seedLeaveHistory(
            Employee employee1,
            Employee employee2,
            Employee manager
    ) {

        // Employee 1

        // Approved annual leave - 3 days
        leaveRequestRepository.save(createLeave(
                employee1,
                LeaveType.ANNUAL,
                LocalDate.of(2026, 11, 2),
                LocalDate.of(2026, 11, 4),
                3,
                "Family function",
                LeaveStatus.APPROVED
        ));

        // Approved sick leave - 2 days
        leaveRequestRepository.save(createLeave(
                employee1,
                LeaveType.SICK,
                LocalDate.of(2026, 11, 16),
                LocalDate.of(2026, 11, 17),
                2,
                "Not feeling well",
                LeaveStatus.APPROVED
        ));

        // Pending casual leave - 1 day
        leaveRequestRepository.save(createLeave(
                employee1,
                LeaveType.CASUAL,
                LocalDate.of(2026, 12, 28),
                LocalDate.of(2026, 12, 28),
                1,
                "Personal work",
                LeaveStatus.PENDING
        ));

        // Employee 2

        // Approved annual leave - 2 days
        leaveRequestRepository.save(createLeave(
                employee2,
                LeaveType.ANNUAL,
                LocalDate.of(2026, 10, 5),
                LocalDate.of(2026, 10, 6),
                2,
                "Personal trip",
                LeaveStatus.APPROVED
        ));

        // Approved casual leave - 1 day
        leaveRequestRepository.save(createLeave(
                employee2,
                LeaveType.CASUAL,
                LocalDate.of(2026, 11, 20),
                LocalDate.of(2026, 11, 20),
                1,
                "Personal work",
                LeaveStatus.APPROVED
        ));

        // Rejected annual leave - 2 days
        leaveRequestRepository.save(createLeave(
                employee2,
                LeaveType.ANNUAL,
                LocalDate.of(2026, 12, 10),
                LocalDate.of(2026, 12, 11),
                2,
                "Personal trip",
                LeaveStatus.REJECTED
        ));

        // Manager

        // Approved annual leave - 2 days
        leaveRequestRepository.save(createLeave(
                manager,
                LeaveType.ANNUAL,
                LocalDate.of(2026, 9, 14),
                LocalDate.of(2026, 9, 15),
                2,
                "Family vacation",
                LeaveStatus.APPROVED
        ));

        // Pending sick leave - 1 day
        leaveRequestRepository.save(createLeave(
                manager,
                LeaveType.SICK,
                LocalDate.of(2026, 12, 24),
                LocalDate.of(2026, 12, 24),
                1,
                "Medical appointment",
                LeaveStatus.PENDING
        ));
    }

    private LeaveRequest createLeave(
            Employee employee,
            LeaveType leaveType,
            LocalDate startDate,
            LocalDate endDate,
            int days,
            String reason,
            LeaveStatus status
    ) {

        return LeaveRequest.builder()
                .employee(employee)
                .leaveType(leaveType)
                .startDate(startDate)
                .endDate(endDate)
                .days(days)
                .reason(reason)
                .status(status)
                .appliedDate(LocalDateTime.now())
                .build();
    }
}
