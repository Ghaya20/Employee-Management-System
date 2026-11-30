package com.gaya.empmsbackend.repository;

import com.gaya.empmsbackend.entity.Employee;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    Optional<Employee> findByUsername(String employeeName);
    boolean existsByUsername(String username);
    Page<Employee> findByManagerUsername(String managerUsername, Pageable pageable);
    Optional<Employee> findByEmail(String email);
}
