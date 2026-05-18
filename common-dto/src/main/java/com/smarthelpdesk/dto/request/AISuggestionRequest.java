package com.smarthelpdesk.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AISuggestionRequest {
    
    @NotBlank(message = "Problem description is required")
    private String problemDescription;
    
}
