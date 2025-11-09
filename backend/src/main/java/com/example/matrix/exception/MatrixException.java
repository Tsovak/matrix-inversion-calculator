package com.example.matrix.exception;

/**
 * Base exception for matrix operation errors.
 */
public class MatrixException extends RuntimeException {

    private final String errorCode;

    public MatrixException(String message, String errorCode) {
        super(message);
        this.errorCode = errorCode;
    }

    public MatrixException(String message, String errorCode, Throwable cause) {
        super(message, cause);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
