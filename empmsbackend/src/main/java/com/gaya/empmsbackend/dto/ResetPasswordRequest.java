package com.gaya.empmsbackend.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
//when user clicks that link they got in their email
public class ResetPasswordRequest {
    private String token;
    private String newPassword;
    private String confirmPassword;
}
