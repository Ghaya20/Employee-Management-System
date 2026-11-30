package com.gaya.empmsbackend.dataSeeder;

import com.gaya.empmsbackend.entity.Employee;
import com.gaya.empmsbackend.entity.Role;
import com.gaya.empmsbackend.repository.EmployeeRepository;
import com.gaya.empmsbackend.repository.PasswordResetTokenRepository;
import com.gaya.empmsbackend.repository.RoleRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
@Transactional
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
    private final PasswordResetTokenRepository passwordResetTokenRepository;
    private final EmployeeRepository employeeRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // wipe existing data
        passwordResetTokenRepository.deleteAll();
        employeeRepository.deleteAll();
        employeeRepository.flush();
        roleRepository.deleteAll();
        roleRepository.flush();

        // recreate roles
        Role adminRole = roleRepository.save(Role.builder().name("ADMIN").build());
        Role employeeRole = roleRepository.save(Role.builder().name("EMPLOYEE").build());
        Role managerRole = roleRepository.save(Role.builder().name("MANAGER").build());

        // create fresh admin
        Employee admin = Employee.builder()
                .firstName("Admin")
                .lastName("User")
                .email("admin@company.com")
                .username("admin")
                .password(passwordEncoder.encode("admin123")) // change after first login
                .roles(Set.of(adminRole))
                .build();
        employeeRepository.save(admin);

        //Manager
        Employee manager = Employee.builder()
                .firstName("Gaya")
                .lastName("Lakh")
                .email("gaya2104@gmail.com")
                .username("gayalakh")
                .password(passwordEncoder.encode("Gaya456"))
                .roles(Set.of(managerRole))
                .manager(admin)
                .build();
        employeeRepository.save(manager);

        //Employee
        Employee employee = Employee.builder()
                .firstName("Aswin")
                .lastName("Jar")
                .email("aswin@123.com")
                .username("aswinjar")
                .password(passwordEncoder.encode("Aswin678"))
                .roles(Set.of(employeeRole))
                .manager(manager)
                .build();
        employeeRepository.save(employee);

        System.out.println("Seeded fresh admin: admin / admin123");
    }
}
