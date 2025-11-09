package com.example.matrix.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response model for matrix inversion operations.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MatrixResponse {

    /**
     * Indicates if the operation was successful.
     */
    private boolean success;

    /**
     * The original input matrix.
     */
    private double[][] original;

    /**
     * The inverted matrix (null if operation failed).
     */
    private double[][] inverted;

    /**
     * The determinant of the original matrix.
     */
    private Double determinant;

    /**
     * Time taken to perform the calculation in milliseconds.
     */
    private Long calculationTime;

    /**
     * Error message if operation failed.
     */
    private String error;

    /**
     * Error code for programmatic error handling.
     */
    private String errorCode;
}
