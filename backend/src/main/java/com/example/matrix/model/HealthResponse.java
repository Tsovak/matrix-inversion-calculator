package com.example.matrix.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

/**
 * Health check response model.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HealthResponse {

    /**
     * Health status of the service.
     */
    private String status;

    /**
     * Timestamp of the health check.
     */
    private String timestamp;

    public static HealthResponse up() {
        return HealthResponse.builder()
                .status("UP")
                .timestamp(Instant.now().toString())
                .build();
    }
}
