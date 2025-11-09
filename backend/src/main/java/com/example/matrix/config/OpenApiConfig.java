package com.example.matrix.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.Contact;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * OpenAPI/Swagger configuration.
 */
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI matrixInversionOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Matrix Inversion Calculator API")
                        .description("REST API for calculating matrix inversions")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Matrix Inversion Calculator")
                                .url("https://github.com/matrix-inversion-calculator")));
    }
}
