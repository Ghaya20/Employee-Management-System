package com.gaya.empmsbackend.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DashboardStatsDto {

    private int leaveBalance;
    private int totalAllocatedLeave;
    private long presentDays;
    private long pendingRequests;
    private long lateArrivals;

}
