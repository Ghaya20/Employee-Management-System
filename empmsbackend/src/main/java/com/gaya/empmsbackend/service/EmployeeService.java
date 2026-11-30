package com.gaya.empmsbackend.service;

import com.gaya.empmsbackend.dto.EmployeeDto;
import com.gaya.empmsbackend.entity.Employee;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface EmployeeService {
    EmployeeDto createEmployee(EmployeeDto employeeDto);
    EmployeeDto getEmployeeById(Long employeeId);
    List<EmployeeDto> getAllEmployees();
    List<EmployeeDto> getTeam(String managerUsername);
    List<EmployeeDto> getDashboardTeam(String username);
    EmployeeDto getMyProfile(String username);
    void saveProfileImage(String username, MultipartFile file);
    EmployeeDto updateEmployee(Long employeeId, EmployeeDto updateEmployee);
    void deleteEmployee(Long employeeId);
    String generateUsername(String firstName, String lastName);
    String generateTempPassword();
    void resolveManagerAndRoles(Employee employee, EmployeeDto employeeDto);
    boolean isManager(Employee employee);

}
