package com.gaya.empmsbackend.service;

import com.gaya.empmsbackend.dto.ChangePasswordRequest;
import com.gaya.empmsbackend.dto.LoginRequest;
import com.gaya.empmsbackend.dto.RegisterRequest;
import com.gaya.empmsbackend.dto.ResetPasswordRequest;
import org.springframework.http.ResponseEntity;

public interface AuthService {
    ResponseEntity<String> register(RegisterRequest registerRequest);
    ResponseEntity<String> login(LoginRequest loginRequest);
    void logout(String username);
    void changePassword(String username, ChangePasswordRequest request);
    void forgotPassword(String email);
    void resetPassword(ResetPasswordRequest request);
}
