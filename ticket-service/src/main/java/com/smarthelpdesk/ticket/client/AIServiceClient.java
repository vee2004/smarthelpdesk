package com.smarthelpdesk.ticket.client;

import com.smarthelpdesk.dto.request.AISuggestionRequest;
import com.smarthelpdesk.dto.response.AISuggestionResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
@RequiredArgsConstructor
@Slf4j
public class AIServiceClient {

    private final RestTemplate restTemplate;

    @Value("${ai.service.url}")
    private String aiServiceUrl;

    public String getSuggestion(String problemDescription) {
        try {
            AISuggestionRequest request = AISuggestionRequest.builder()
                    .problemDescription(problemDescription)
                    .build();

            AISuggestionResponse response = restTemplate.postForObject(
                    aiServiceUrl + "/ai/suggest",
                    request,
                    AISuggestionResponse.class
            );

            if (response != null && response.isSuccess()) {
                return response.getSuggestion();
            }

            return "AI suggestion not available at the moment.";
        } catch (Exception e) {
            log.error("Error calling AI service: {}", e.getMessage());
            return "AI suggestion service unavailable. Please try again later.";
        }
    }

}
