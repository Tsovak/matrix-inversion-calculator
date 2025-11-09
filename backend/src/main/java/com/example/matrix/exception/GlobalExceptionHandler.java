package com.example.matrix.exception;

import com.example.matrix.model.MatrixResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.stream.Collectors;

/**
 * Global exception handler for REST API endpoints.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger logger = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    /**
     * Handle matrix-specific exceptions.
     */
    @ExceptionHandler(MatrixException.class)
    public ResponseEntity<MatrixResponse> handleMatrixException(MatrixException ex) {
        logger.error("Matrix operation error: {}", ex.getMessage(), ex);

        MatrixResponse response = MatrixResponse.builder()
                .success(false)
                .error(ex.getMessage())
                .errorCode(ex.getErrorCode())
                .build();

        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(response);
    }

    /**
     * Handle validation errors.
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<MatrixResponse> handleValidationException(MethodArgumentNotValidException ex) {
        String errorMessage = ex.getBindingResult().getFieldErrors().stream()
                .map(FieldError::getDefaultMessage)
                .collect(Collectors.joining(", "));

        logger.error("Validation error: {}", errorMessage);

        MatrixResponse response = MatrixResponse.builder()
                .success(false)
                .error("Validation error: " + errorMessage)
                .errorCode("VALIDATION_ERROR")
                .build();

        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(response);
    }

    /**
     * Handle unexpected errors.
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<MatrixResponse> handleGenericException(Exception ex) {
        logger.error("Unexpected error occurred", ex);

        MatrixResponse response = MatrixResponse.builder()
                .success(false)
                .error("An unexpected error occurred: " + ex.getMessage())
                .errorCode("INTERNAL_ERROR")
                .build();

        return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(response);
    }
}
