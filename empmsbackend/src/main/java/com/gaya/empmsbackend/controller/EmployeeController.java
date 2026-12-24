package com.gaya.empmsbackend.controller;

import com.gaya.empmsbackend.dto.DashboardDto;
import com.gaya.empmsbackend.dto.EmployeeDto;
import com.gaya.empmsbackend.entity.Employee;
import com.gaya.empmsbackend.service.DashboardService;
import com.gaya.empmsbackend.service.EmployeeService;
import jakarta.mail.Multipart;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@CrossOrigin("http://localhost:5173")
@AllArgsConstructor
@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private EmployeeService employeeService;
    private DashboardService dashboardService;

    @GetMapping("/protected-data")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> getProtectedData(Authentication authentication){
        String username = authentication.getName();
        return ResponseEntity.ok().body("Welcome "+ username+", here is your admin data");
    }

    @PostMapping("/create")
    public ResponseEntity<EmployeeDto> createEmployee(@RequestBody EmployeeDto employeeDto){
        EmployeeDto savedEmployee = employeeService.createEmployee(employeeDto);
        return new ResponseEntity<>(savedEmployee, HttpStatus.CREATED);
    }

    @GetMapping("{id}")
    public ResponseEntity<EmployeeDto> getEmployeeById(@PathVariable("id") Long employeeId){
        EmployeeDto foundEmployee = employeeService.getEmployeeById(employeeId);
        return new ResponseEntity<>(foundEmployee, HttpStatus.OK);
    }

    @GetMapping("/all")
    public ResponseEntity<List<EmployeeDto>> getEmployees(){
        List<EmployeeDto> employees = employeeService.getAllEmployees();
        return new ResponseEntity<>(employees, HttpStatus.OK);
    }

    @GetMapping("/team")
    public ResponseEntity<List<EmployeeDto>> getMyTeam(Authentication authentication){
        String username = authentication.getName();
        List<EmployeeDto> team = employeeService.getTeam(username);
        return new ResponseEntity<>(team, HttpStatus.OK);
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardDto> getDashboard(Authentication authentication){
        String username = authentication.getName();
        DashboardDto dashboardDto = dashboardService.getDashboard(username);
        return new ResponseEntity<>(dashboardDto, HttpStatus.OK);
    }

    @GetMapping("/me")
    public ResponseEntity<EmployeeDto> getMyProfile(Authentication authentication){
        String username = authentication.getName();
        EmployeeDto employeeDto = employeeService.getMyProfile(username);
        return new ResponseEntity<>(employeeDto, HttpStatus.OK);
    }

    @PostMapping(value = "/profileImage", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<String> saveProfileImage(Authentication authentication, @RequestParam("file")MultipartFile file){
        String username = authentication.getName();
        employeeService.saveProfileImage(username, file);
        return ResponseEntity.ok("Profile picture updated successfully");
    }

    @PutMapping("{id}")
    public ResponseEntity<EmployeeDto> updateEmployee(@PathVariable("id") Long employeeId, @RequestBody EmployeeDto updateEmployee){
        EmployeeDto employeeDto = employeeService.updateEmployee(employeeId, updateEmployee);
        return new ResponseEntity<>(employeeDto, HttpStatus.OK);
    }

    @DeleteMapping("{id}")
    public ResponseEntity<String> deleteEmployee(@PathVariable("id") Long id){
        employeeService.deleteEmployee(id);
        return ResponseEntity.ok("Employee successfully deleted");
    }
}
