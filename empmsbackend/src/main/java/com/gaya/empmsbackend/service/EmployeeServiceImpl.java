package com.gaya.empmsbackend.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.gaya.empmsbackend.dto.EmployeeDto;
import com.gaya.empmsbackend.entity.Employee;
import com.gaya.empmsbackend.entity.Role;
import com.gaya.empmsbackend.exception.ResourceNotFoundException;
import com.gaya.empmsbackend.mapper.EmployeeMapper;
import com.gaya.empmsbackend.repository.EmployeeRepository;
import com.gaya.empmsbackend.repository.RoleRepository;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.*;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class EmployeeServiceImpl implements EmployeeService{
    private EmployeeRepository employeeRepository;
    private RoleRepository roleRepository;
    private Cloudinary cloudinary;

    @Override
    public String generateUsername(String firstName, String lastName){
        String baseUsername = (firstName+"."+lastName).toLowerCase().replaceAll("\\s+", "");
        String username = baseUsername;
        int counter =1;
        while(employeeRepository.existsByUsername(username)){
            username = baseUsername+counter;
            counter++;
        }
        return username;
    }

    @Override
    public String generateTempPassword(){
        return UUID.randomUUID().toString().substring(0,8);
    }

    @Override
    public void resolveManagerAndRoles(Employee employee, EmployeeDto employeeDto){
        if(employeeDto.getManagerId()!=null){
            Employee manager = employeeRepository.findById(employeeDto.getManagerId())
                    .orElseThrow(()->new ResourceNotFoundException("Manager with id "+ employeeDto.getManagerId()+ " is not found"));
            employee.setManager(manager);
        }

        if(employeeDto.getRoleNames()!=null){
            Set<Role> roles = employeeDto.getRoleNames().stream()
                    .map(roleName -> roleRepository.findByName(roleName)
                            .orElseThrow(()-> new ResourceNotFoundException("Role name "+ roleName+ " is not found")))
                    .collect(Collectors.toSet());
            employee.setRoles(roles);
        }
    }

    @Override
    public boolean isManager(Employee employee){
        return employee.getRoles().stream().anyMatch(role -> role.getName().equals("MANAGER"));
    }

    @Override
    //v use this override so that if v ever create a method with a typo, compiler will tell us this method doesnt exist in interface and ask us wt r v actually overriding here.
    public EmployeeDto createEmployee(EmployeeDto employeeDto){
        Employee employee = EmployeeMapper.mapToEmployee(employeeDto);
        //username
        String username = generateUsername(employee.getFirstName(), employee.getLastName());
        employee.setUsername(username);

        String tempPassword = generateTempPassword();
        employee.setPassword(tempPassword);
        resolveManagerAndRoles(employee, employeeDto);

        Employee createEmployee = employeeRepository.save(employee);
        return EmployeeMapper.mapToEmployeeDto(createEmployee);
    }

    @Override
    public EmployeeDto getEmployeeById(Long employeeId){
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(()-> new ResourceNotFoundException("Employee does not exist with the id: "+ employeeId));
        return EmployeeMapper.mapToEmployeeDto(employee);
    }

    @Override
    public List<EmployeeDto> getAllEmployees(){
        List<Employee> employees = employeeRepository.findAll();
        return employees.stream()
                .map((employee)->EmployeeMapper.mapToEmployeeDto(employee))
                .collect(Collectors.toList());

    }

    @Override
    public List<EmployeeDto> getTeam(String username){
        Employee employee = employeeRepository.findByUsername(username).orElseThrow(()-> new UsernameNotFoundException("Username "+ username + "is not found"));

        String managerUsername;
        if(isManager(employee)){
            managerUsername = employee.getUsername();
        }else {
            if(employee.getManager()==null){
                return Collections.emptyList();
            }
            managerUsername = employee.getManager().getUsername();
        }

        Page<Employee> employees = employeeRepository.findByManagerUsername(managerUsername, Pageable.unpaged());
        return employees.getContent()
                .stream()
                .map(EmployeeMapper :: mapToEmployeeDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<EmployeeDto> getDashboardTeam(String username){
        Employee employee = employeeRepository.findByUsername(username).orElseThrow(()-> new UsernameNotFoundException("Username "+ username + "is not found"));

        String managerUsername;
        if(isManager(employee)){
            managerUsername = employee.getUsername();
        }else {
            if(employee.getManager()==null){
                return Collections.emptyList();
            }
            managerUsername = employee.getManager().getUsername();
        }

        Page<Employee> employees = employeeRepository.findByManagerUsername(managerUsername, PageRequest.of(0,4));
        return employees.getContent()
                .stream()
                .map(EmployeeMapper :: mapToEmployeeDto)
                .collect(Collectors.toList());
    }

    @Override
    public EmployeeDto getMyProfile(String username){
        Employee employee = employeeRepository.findByUsername(username)
                .orElseThrow(()-> new UsernameNotFoundException("Username "+ username+ " is not found"));
        return EmployeeMapper.mapToEmployeeDto(employee);
    }

    @Override
    public void saveProfileImage(String username, MultipartFile file) {
        Employee employee = employeeRepository.findByUsername(username).orElseThrow(() -> new UsernameNotFoundException(
                "Username " + username + " is not found"));

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please select an Image");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new IllegalArgumentException("Image size should be lesser than 5MB");
        }
        //validating the file
        String contentType = file.getContentType();
        if (contentType == null || !Set.of("image/jpeg", "image/png", "image/webp").contains(contentType)) {
            throw new IllegalArgumentException("Only JPG, PNG and WEBP images are allowed");
        }

        try {
            Map uploadResult = cloudinary.uploader().upload(
                    file.getBytes(),
                    ObjectUtils.asMap(
                            "folder", "EmpMan/Profile_Pictures",
                            "resource_type", "image"
                    )
            );
            String imageUrl = (String) uploadResult.get("secure_url");
            employee.setProfileImageUrl(imageUrl);
            employeeRepository.save(employee);
        }
        catch(IOException e){
            throw new RuntimeException("Failed to read image", e);
        }
        catch (Exception e){
            throw new RuntimeException("Failed to upload image to cloudinary", e);
        }

    }

    @Override
    public EmployeeDto updateEmployee(Long employeeId, EmployeeDto updateEmployee){
        Employee employee = employeeRepository.findById(employeeId).orElseThrow(()-> new ResourceNotFoundException("Employee does not exist with the id "+employeeId));
        employee.setFirstName(updateEmployee.getFirstName());
        employee.setLastName(updateEmployee.getLastName());
        employee.setEmail(updateEmployee.getEmail());
        resolveManagerAndRoles(employee, updateEmployee);
        Employee updatedEmployee = employeeRepository.save(employee);

        return EmployeeMapper.mapToEmployeeDto(updatedEmployee);
    }

    @Override
    public void deleteEmployee(Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId).orElseThrow(()->new ResourceNotFoundException("Employee does not exist with this id "+employeeId));
        employeeRepository.deleteById(employeeId);
    }
}
