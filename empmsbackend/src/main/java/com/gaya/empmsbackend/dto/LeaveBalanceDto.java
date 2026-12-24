package com.gaya.empmsbackend.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class LeaveBalanceDto {
    private int annualTotal;
    private int annualUsed;
    private int annualBalance;

    private int casualTotal;
    private int casualUsed;
    private int casualBalance;

    private int sickTotal;
    private int sickUsed;
    private int sickBalance;
}
