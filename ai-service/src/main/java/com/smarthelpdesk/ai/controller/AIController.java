package com.smarthelpdesk.ai.controller;

import com.smarthelpdesk.ai.service.AIService;
import com.smarthelpdesk.dto.request.AISuggestionRequest;
import com.smarthelpdesk.dto.response.AISuggestionResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/ai")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "AI Suggestions", description = "APIs for generating AI-powered troubleshooting suggestions")
public class AIController {

    private final AIService aiService;

    @Value("${ollama.model}")
    private String modelName;

    @PostMapping("/suggest")
    @Operation(summary = "Get AI suggestion", description = "Generates AI-powered troubleshooting suggestion using Ollama")
    public ResponseEntity<AISuggestionResponse> getSuggestion(
            @Valid @RequestBody AISuggestionRequest request) {

        log.info("Received AI suggestion request");

        String suggestion = aiService.generateSuggestion(request.getProblemDescription());

        boolean success = suggestion != null && !suggestion.trim().isEmpty();
        AISuggestionResponse response = AISuggestionResponse.builder()
                .suggestion(success ? suggestion : "")
                .model(modelName)
                .success(success)
                .build();

        return ResponseEntity.ok(response);
    }

    @GetMapping("/health")
    @Operation(summary = "Check AI service health", description = "Checks if the AI service is running")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("AI Service is running with model: " + modelName);
    }

}
