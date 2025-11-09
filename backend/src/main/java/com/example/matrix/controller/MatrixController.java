package com.example.matrix.controller;

import com.example.matrix.model.MatrixRequest;
import com.example.matrix.model.MatrixResponse;
import com.example.matrix.service.MatrixService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller for matrix operations.
 */
@RestController
@RequestMapping("/api/matrix")
@CrossOrigin(origins = "*")
@Tag(name = "Matrix Operations", description = "API endpoints for matrix calculations")
public class MatrixController {

    private static final Logger logger = LoggerFactory.getLogger(MatrixController.class);
    private final MatrixService matrixService;

    public MatrixController(MatrixService matrixService) {
        this.matrixService = matrixService;
    }

    /**
     * Inverts a given matrix.
     *
     * @param request Matrix to invert
     * @return Inverted matrix or error response
     */
    @PostMapping("/invert")
    @Operation(
        summary = "Invert a matrix",
        description = "Calculates the inverse of a square matrix (2x2 to 10x10)",
        responses = {
            @ApiResponse(
                responseCode = "200",
                description = "Matrix successfully inverted",
                content = @Content(schema = @Schema(implementation = MatrixResponse.class))
            ),
            @ApiResponse(
                responseCode = "400",
                description = "Invalid matrix or non-invertible matrix",
                content = @Content(schema = @Schema(implementation = MatrixResponse.class))
            )
        }
    )
    public ResponseEntity<MatrixResponse> invertMatrix(@Valid @RequestBody MatrixRequest request) {
        logger.info("Received matrix inversion request for {}x{} matrix",
                request.getMatrix().length,
                request.getMatrix()[0].length);

        MatrixResponse response = matrixService.invertMatrix(request);
        return ResponseEntity.ok(response);
    }
}
