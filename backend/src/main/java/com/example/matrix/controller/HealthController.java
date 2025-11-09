package com.example.matrix.controller;

import com.example.matrix.model.HealthResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Health check controller.
 */
@RestController
@RequestMapping("/api/health")
@CrossOrigin(origins = "*")
@Tag(name = "Health", description = "Service health check endpoint")
public class HealthController {

    /**
     * Health check endpoint.
     *
     * @return Health status
     */
    @GetMapping
    @Operation(summary = "Health check", description = "Check if the service is running")
    public HealthResponse health() {
        return HealthResponse.up();
    }
}
