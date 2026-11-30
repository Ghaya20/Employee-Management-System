package com.gaya.empmsbackend.service;

import lombok.AllArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class EmailService {
    private JavaMailSender javaMailSender;// built in spring entity

    public void sendPasswordResetToken(String email, String token){
        String resetPasswordLink = "http://localHost:8080/reset-password?token="+token;

        SimpleMailMessage message = new SimpleMailMessage(); // built in spring entity
        message.setTo(email);
        message.setSubject("Password Reset Link");
        message.setText("Click this link to reset password: "+ resetPasswordLink + "\n This link expires in 15 minutes.");

        javaMailSender.send(message);
    }
}
