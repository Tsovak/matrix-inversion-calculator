package com.example.matrix.model;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Max;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * Request model for matrix inversion operations.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MatrixRequest {

    /**
     * The matrix to invert, represented as a 2D array of doubles.
     */
    @NotNull(message = "Matrix cannot be null")
    private double[][] matrix;

    /**
     * Optional precision for decimal places in the result.
     * Default is 4 decimal places.
     */
    @Min(value = 0, message = "Precision must be at least 0")
    @Max(value = 10, message = "Precision cannot exceed 10")
    private Integer precision = 4;
}
