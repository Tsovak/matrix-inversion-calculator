package com.example.matrix.controller;

import com.example.matrix.model.MatrixRequest;
import com.example.matrix.model.MatrixResponse;
import com.example.matrix.service.MatrixService;
import com.example.matrix.exception.NonInvertibleMatrixException;
import com.example.matrix.exception.InvalidMatrixException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Integration tests for MatrixController.
 */
@WebMvcTest(MatrixController.class)
class MatrixControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private MatrixService matrixService;

    @Test
    void testInvertMatrixSuccess() throws Exception {
        double[][] inputMatrix = {{1, 2}, {3, 4}};
        double[][] invertedMatrix = {{-2, 1}, {1.5, -0.5}};

        MatrixRequest request = new MatrixRequest(inputMatrix, 4);
        MatrixResponse mockResponse = MatrixResponse.builder()
                .success(true)
                .original(inputMatrix)
                .inverted(invertedMatrix)
                .determinant(-2.0)
                .calculationTime(10L)
                .build();

        when(matrixService.invertMatrix(any(MatrixRequest.class)))
                .thenReturn(mockResponse);

        mockMvc.perform(post("/api/matrix/invert")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.inverted").isArray())
                .andExpect(jsonPath("$.determinant").value(-2.0))
                .andExpect(jsonPath("$.calculationTime").exists());
    }

    @Test
    void testInvertMatrixNonInvertible() throws Exception {
        double[][] singularMatrix = {{1, 2}, {2, 4}};
        MatrixRequest request = new MatrixRequest(singularMatrix, 4);

        when(matrixService.invertMatrix(any(MatrixRequest.class)))
                .thenThrow(new NonInvertibleMatrixException("Matrix is not invertible"));

        mockMvc.perform(post("/api/matrix/invert")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.error").value("Matrix is not invertible"))
                .andExpect(jsonPath("$.errorCode").value("NON_INVERTIBLE_MATRIX"));
    }

    @Test
    void testInvertMatrixInvalidMatrix() throws Exception {
        double[][] nonSquare = {{1, 2, 3}, {4, 5, 6}};
        MatrixRequest request = new MatrixRequest(nonSquare, 4);

        when(matrixService.invertMatrix(any(MatrixRequest.class)))
                .thenThrow(new InvalidMatrixException("Matrix must be square"));

        mockMvc.perform(post("/api/matrix/invert")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errorCode").value("INVALID_MATRIX"));
    }

    @Test
    void testInvertMatrixNullInput() throws Exception {
        MatrixRequest request = new MatrixRequest(null, 4);

        mockMvc.perform(post("/api/matrix/invert")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.errorCode").value("VALIDATION_ERROR"));
    }

    @Test
    void testInvertMatrixInvalidPrecision() throws Exception {
        double[][] matrix = {{1, 2}, {3, 4}};
        MatrixRequest request = new MatrixRequest(matrix, 15); // Exceeds max precision

        mockMvc.perform(post("/api/matrix/invert")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest());
    }
}
