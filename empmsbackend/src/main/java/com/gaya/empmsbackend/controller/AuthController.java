package com.gaya.empmsbackend.controller;

import com.gaya.empmsbackend.dto.*;
import com.gaya.empmsbackend.repository.EmployeeRepository;
import com.gaya.empmsbackend.repository.RoleRepository;
import com.gaya.empmsbackend.security.JwtUtil;
import com.gaya.empmsbackend.service.AuthService;
import lombok.AllArgsConstructor;
import org.springframework.http.RequestEntity;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.web.bind.annotation.*;

@CrossOrigin("http://localhost:5173")
@RestController
@RequestMapping("/auth")
@AllArgsConstructor
public class AuthController {
    private AuthService authService;

    @PostMapping("/register") // LINK: https://localhost:8080/auth/register
    @PreAuthorize("hasRole('ADMIN")
    public ResponseEntity<String> register(@RequestBody RegisterRequest registerRequest){
        return authService.register(registerRequest);
    }

    @PostMapping("/login") // LINK: https://localhost:8080/auth/login
    public ResponseEntity<String> login(@RequestBody LoginRequest loginRequest){
        return authService.login(loginRequest);
    }

    @PostMapping("/logout") // LINK: https://localhost:8080/auth/logout
    public ResponseEntity<String> logout(Authentication authentication){
        authService.logout(authentication.getName());
        return ResponseEntity.ok("You have been logged Out Successfully");
    }

    @PutMapping("/change-password")
    public ResponseEntity<String> changePassword(@RequestBody ChangePasswordRequest request, Authentication authentication){
        String username = authentication.getName();
        authService.changePassword(username, request);
        return ResponseEntity.ok("Password Changed Successfully");
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(@RequestBody ForgotPasswordRequest request){
        authService.forgotPassword(request.getEmail());
        return ResponseEntity.ok("If that email exists, a reset link has been sent to that email");
    }

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@RequestBody ResetPasswordRequest request){
        authService.resetPassword(request);
        return ResponseEntity.ok("Password reset successful");
    }

}
