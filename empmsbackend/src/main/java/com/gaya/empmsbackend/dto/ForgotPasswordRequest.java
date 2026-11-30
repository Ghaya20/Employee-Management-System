package com.gaya.empmsbackend.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
//starts when v click forgotPassword button
public class ForgotPasswordRequest {
    private String email;
}
