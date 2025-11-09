package com.example.matrix.service;

import com.example.matrix.exception.InvalidMatrixException;
import com.example.matrix.exception.MatrixException;
import com.example.matrix.exception.NonInvertibleMatrixException;
import com.example.matrix.model.MatrixRequest;
import com.example.matrix.model.MatrixResponse;
import org.apache.commons.math3.linear.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Service for matrix operations including inversion.
 */
@Service
public class MatrixService {

    private static final Logger logger = LoggerFactory.getLogger(MatrixService.class);
    private static final double DETERMINANT_THRESHOLD = 1e-10;

    /**
     * Inverts the given matrix and returns the result.
     *
     * @param request Matrix request containing the matrix to invert
     * @return Matrix response with inverted matrix or error
     */
    public MatrixResponse invertMatrix(MatrixRequest request) {
        long startTime = System.currentTimeMillis();

        try {
            double[][] inputMatrix = request.getMatrix();
            validateMatrix(inputMatrix);

            // Create RealMatrix from input
            RealMatrix matrix = MatrixUtils.createRealMatrix(inputMatrix);

            // Calculate determinant
            double determinant = new LUDecomposition(matrix).getDeterminant();
            logger.info("Matrix determinant: {}", determinant);

            // Check if matrix is invertible
            if (Math.abs(determinant) < DETERMINANT_THRESHOLD) {
                throw new NonInvertibleMatrixException(
                    "Matrix is not invertible (determinant ≈ 0)"
                );
            }

            // Invert the matrix
            RealMatrix inverse = MatrixUtils.inverse(matrix);

            // Round the result based on precision
            double[][] invertedMatrix = roundMatrix(
                inverse.getData(),
                request.getPrecision()
            );

            long calculationTime = System.currentTimeMillis() - startTime;

            return MatrixResponse.builder()
                    .success(true)
                    .original(inputMatrix)
                    .inverted(invertedMatrix)
                    .determinant(roundValue(determinant, request.getPrecision()))
                    .calculationTime(calculationTime)
                    .build();

        } catch (MatrixException e) {
            throw e;
        } catch (SingularMatrixException e) {
            throw new NonInvertibleMatrixException(
                "Matrix is singular and cannot be inverted",
                e
            );
        } catch (Exception e) {
            logger.error("Error during matrix inversion", e);
            throw new InvalidMatrixException(
                "Failed to invert matrix: " + e.getMessage(),
                e
            );
        }
    }

    /**
     * Validates the input matrix.
     *
     * @param matrix Matrix to validate
     * @throws InvalidMatrixException if matrix is invalid
     */
    private void validateMatrix(double[][] matrix) {
        if (matrix == null || matrix.length == 0) {
            throw new InvalidMatrixException("Matrix cannot be null or empty");
        }

        int rows = matrix.length;
        int cols = matrix[0].length;

        // Check if matrix is square
        if (rows != cols) {
            throw new InvalidMatrixException(
                String.format("Matrix must be square. Got %dx%d matrix", rows, cols)
            );
        }

        // Check matrix size constraints
        if (rows < 2 || rows > 1000) {
            throw new InvalidMatrixException(
                String.format("Matrix size must be between 2x2 and 1000x1000. Got %dx%d", rows, cols)
            );
        }

        // Validate all rows have same length and values are valid
        for (int i = 0; i < rows; i++) {
            if (matrix[i] == null || matrix[i].length != cols) {
                throw new InvalidMatrixException(
                    "All rows must have the same number of columns"
                );
            }

            for (int j = 0; j < cols; j++) {
                if (Double.isNaN(matrix[i][j]) || Double.isInfinite(matrix[i][j])) {
                    throw new InvalidMatrixException(
                        String.format("Invalid value at position [%d][%d]", i, j)
                    );
                }
            }
        }
    }

    /**
     * Rounds all values in a matrix to the specified precision.
     *
     * @param matrix Matrix to round
     * @param precision Number of decimal places
     * @return Rounded matrix
     */
    private double[][] roundMatrix(double[][] matrix, int precision) {
        double[][] rounded = new double[matrix.length][matrix[0].length];

        for (int i = 0; i < matrix.length; i++) {
            for (int j = 0; j < matrix[i].length; j++) {
                rounded[i][j] = roundValue(matrix[i][j], precision);
            }
        }

        return rounded;
    }

    /**
     * Rounds a value to the specified precision.
     *
     * @param value Value to round
     * @param precision Number of decimal places
     * @return Rounded value
     */
    private double roundValue(double value, int precision) {
        if (Double.isNaN(value) || Double.isInfinite(value)) {
            return value;
        }

        BigDecimal bd = BigDecimal.valueOf(value);
        bd = bd.setScale(precision, RoundingMode.HALF_UP);
        return bd.doubleValue();
    }
}
