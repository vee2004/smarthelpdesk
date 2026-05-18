package com.smarthelpdesk.ticket.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.Contact;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenAPIConfig {

    @Bean
    public OpenAPI ticketServiceOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Ticket Service API")
                        .description("REST API for SmartHelpdesk Ticket Management")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("SmartHelpdesk Team")
                                .email("support@smarthelpdesk.com")));
    }

}
