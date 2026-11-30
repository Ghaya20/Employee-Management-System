package com.gaya.empmsbackend.mapper;

import com.gaya.empmsbackend.dto.EmployeeDto;
import com.gaya.empmsbackend.entity.Employee;
import com.gaya.empmsbackend.entity.Role;

import java.util.Set;
import java.util.stream.Collectors;

public class EmployeeMapper {

    public static EmployeeDto mapToEmployeeDto(Employee employee){
        Long managerId = null;
        String managerName = null;
        if(employee.getManager()!=null){
            managerId = employee.getManager().getId();
            managerName = employee.getManager().getFirstName()+" "+ employee.getManager().getLastName();
        }

        Set<String> rolenames = employee.getRoles().stream().map(Role::getName).collect(Collectors.toSet());
        return EmployeeDto.builder()
                .id(employee.getId())
                .username(employee.getUsername())
                .firstName(employee.getFirstName())
                .lastName(employee.getLastName())
                .email(employee.getEmail())
                .designation(employee.getDesignation())
                .phone(employee.getPhone())
                .joiningDate(employee.getJoiningDate())
                .profileImageUrl(employee.getProfileImageUrl())
                .roleNames(rolenames)
                .managerId(managerId)
                .managerName(managerName)
                .build();
    }

    public static Employee mapToEmployee(EmployeeDto employeeDto){
        Employee emp = new Employee();
        emp.setId(employeeDto.getId());
        emp.setFirstName(employeeDto.getFirstName());
        emp.setLastName(employeeDto.getLastName());
        emp.setEmail(employeeDto.getEmail());
        emp.setDesignation(employeeDto.getDesignation());
        emp.setPhone(employeeDto.getPhone());
        emp.setProfileImageUrl(employeeDto.getProfileImageUrl());
        return emp;
    }
}
