package com.gaya.empmsbackend.service;

import com.gaya.empmsbackend.dto.ChangePasswordRequest;
import com.gaya.empmsbackend.dto.LoginRequest;
import com.gaya.empmsbackend.dto.RegisterRequest;
import com.gaya.empmsbackend.dto.ResetPasswordRequest;
import com.gaya.empmsbackend.entity.Employee;
import com.gaya.empmsbackend.entity.PasswordResetToken;
import com.gaya.empmsbackend.entity.Role;
import com.gaya.empmsbackend.exception.InvalidPasswordException;
import com.gaya.empmsbackend.exception.InvalidTokenException;
import com.gaya.empmsbackend.exception.PasswordMismatchException;
import com.gaya.empmsbackend.exception.ResourceNotFoundException;
import com.gaya.empmsbackend.repository.EmployeeRepository;
import com.gaya.empmsbackend.repository.PasswordResetTokenRepository;
import com.gaya.empmsbackend.repository.RoleRepository;
import com.gaya.empmsbackend.security.JwtUtil;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

@Service
@AllArgsConstructor
public class AuthServiceImpl implements AuthService{
    private AuthenticationManager authenticationManager;
    private JwtUtil jwtUtil;
    private EmployeeRepository employeeRepository;
    private RoleRepository roleRepository;
    private PasswordEncoder passwordEncoder;
    private PasswordResetTokenRepository passwordResetTokenRepository;
    private EmailService emailService;

    @Override
    public ResponseEntity<String> register(RegisterRequest registerRequest){
        if(employeeRepository.existsByUsername(registerRequest.getUsername())){
            return ResponseEntity.badRequest().body("Username is taken");
        }

        Employee employee = new Employee();
        employee.setUsername(registerRequest.getUsername());

        String encodedPassword = passwordEncoder.encode(registerRequest.getPassword());
        System.out.println("encodedPw: "+ encodedPassword);
        employee.setPassword(encodedPassword);

        employee.setEmail(registerRequest.getEmail());

        Set<Role> roles = new HashSet<>();
        for(String rolename : registerRequest.getRoles()){
            Role role = roleRepository.findByName(rolename).orElseThrow(()->new RuntimeException("Role: "+rolename+" not found"));
            roles.add(role);
        }
        employee.setRoles(roles);
        employeeRepository.save(employee);
        return ResponseEntity.ok().body("Successfully Registered");
    }

    @Override
    public ResponseEntity<String> login(LoginRequest loginRequest){
        try{
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword())
            );
        }catch(Exception e){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Username or paswword");
        }
        String token = jwtUtil.generateToken(loginRequest.getUsername());
        return ResponseEntity.ok(token);
    }

    @Override
    public void logout(String username){
        Employee employee = employeeRepository.findByUsername(username)
                .orElseThrow(()->new UsernameNotFoundException("Username not found"));
        employee.setCheckTokensValidAfter(LocalDateTime.now());
        employeeRepository.save(employee);
    }

    @Override
    public void changePassword(String username, ChangePasswordRequest request){
        Employee employee = employeeRepository.findByUsername(username)
                .orElseThrow(()->new UsernameNotFoundException("Username "+username+" was not found"));
        if (!passwordEncoder.matches(request.getOldPassword(), employee.getPassword())){
            throw new InvalidPasswordException("Old password is incorrect");
        }
        if(!request.getNewPassword().equals(request.getConfirmPassword())){
            throw new PasswordMismatchException("New password and confirm password do not match");
        }
        if(passwordEncoder.matches(request.getNewPassword(), employee.getPassword())){
            throw new InvalidPasswordException("Old password and new password should not be same");
        }

        employee.setPassword(passwordEncoder.encode(request.getNewPassword()));
        employeeRepository.save(employee);
    }

    @Override
    public void forgotPassword(String email){
        Optional<Employee> employeeOpt = employeeRepository.findByEmail(email);
        if(employeeOpt.isEmpty()){
            return;
        }
        Employee employee = employeeOpt.get();
        String token = UUID.randomUUID().toString();

        PasswordResetToken resetToken = new PasswordResetToken();
        resetToken.setToken(token);
        resetToken.setEmployee(employee);
        resetToken.setExpiryDate(LocalDateTime.now().plusMinutes(15));
        passwordResetTokenRepository.save(resetToken);
        emailService.sendPasswordResetToken(employee.getEmail(), token);

    }
    @Override
    public void resetPassword(ResetPasswordRequest request){
        PasswordResetToken token = passwordResetTokenRepository.findByToken(request.getToken()).orElseThrow(()->new InvalidTokenException("Token is invalid or has expired"));
        if(token.getExpiryDate().isBefore(LocalDateTime.now())){
            passwordResetTokenRepository.delete(token);
            throw new InvalidTokenException("Token is invalid or has expired");
        }
        if(!request.getNewPassword().equals(request.getConfirmPassword())){
            throw new PasswordMismatchException("New Password is not same as Confirm Password");
        }
        Employee employee = token.getEmployee();
        employee.setPassword(passwordEncoder.encode(request.getNewPassword()));
        employeeRepository.save(employee);

        passwordResetTokenRepository.delete(token);
    }
}
