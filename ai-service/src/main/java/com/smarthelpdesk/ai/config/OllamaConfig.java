package com.smarthelpdesk.ai.config;

import io.github.ollama4j.OllamaAPI;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OllamaConfig {

    @Value("${ollama.host}")
    private String ollamaHost;

    @Bean
    public OllamaAPI ollamaAPI() {
        return new OllamaAPI(ollamaHost);
    }

}
