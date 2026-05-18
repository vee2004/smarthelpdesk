package com.smarthelpdesk.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TicketResponse {
    
    private Long id;
    private String title;
    private String description;
    private String status;
    private String priority;
    private String aiSuggestedSolution;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
}
