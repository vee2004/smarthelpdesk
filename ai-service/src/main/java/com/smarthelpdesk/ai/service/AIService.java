package com.smarthelpdesk.ai.service;

import io.github.ollama4j.OllamaAPI;
import io.github.ollama4j.models.OllamaResult;
import io.github.ollama4j.utils.Options;
import io.github.ollama4j.utils.OptionsBuilder;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class AIService {

    private final OllamaAPI ollamaAPI;

    @Value("${ollama.model}")
    private String modelName;

    @Value("${ollama.timeout}")
    private int timeout;

    public String generateSuggestion(String problemDescription) {
        try {
            log.info("Generating AI suggestion for problem: {}", problemDescription);

            // Set timeout for the API
            ollamaAPI.setRequestTimeoutSeconds(timeout);

            // Create a helpful prompt for IT helpdesk troubleshooting
            String prompt = buildPrompt(problemDescription);

            // Configure options
            Options options = new OptionsBuilder()
                    .setTemperature(0.7f)
                    .setTopP(0.9f)
                    .build();

            // Generate response from Ollama (with stream parameter set to false)
            OllamaResult result = ollamaAPI.generate(modelName, prompt, false, options);

            String suggestion = result.getResponse();
            log.info("AI suggestion generated successfully");

            return suggestion;

        } catch (Exception e) {
            log.error("Error generating AI suggestion: {}", e.getMessage(), e);
            // Return null on error so controller can mark the response as unsuccessful
            return null;
        }
    }

    private String buildPrompt(String problemDescription) {
        return String.format(
                "You are an IT helpdesk expert. A user has reported the following issue:\n\n" +
                        "\"%s\"\n\n" +
                        "Provide a clear, concise troubleshooting solution with step-by-step instructions. " +
                        "Keep the response practical and easy to follow. Limit to 3-5 key steps.",
                problemDescription);
    }

}
