package com.example.matrix.exception;

/**
 * Exception thrown when matrix input is invalid.
 */
public class InvalidMatrixException extends MatrixException {

    public InvalidMatrixException(String message) {
        super(message, "INVALID_MATRIX");
    }

    public InvalidMatrixException(String message, Throwable cause) {
        super(message, "INVALID_MATRIX", cause);
    }
}
