package com.example.matrix.exception;

/**
 * Exception thrown when attempting to invert a non-invertible matrix.
 */
public class NonInvertibleMatrixException extends MatrixException {

    public NonInvertibleMatrixException(String message) {
        super(message, "NON_INVERTIBLE_MATRIX");
    }

    public NonInvertibleMatrixException(String message, Throwable cause) {
        super(message, "NON_INVERTIBLE_MATRIX", cause);
    }
}
