package com.example.matrix.service;

import com.example.matrix.exception.InvalidMatrixException;
import com.example.matrix.exception.NonInvertibleMatrixException;
import com.example.matrix.model.MatrixRequest;
import com.example.matrix.model.MatrixResponse;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for MatrixService.
 */
class MatrixServiceTest {

    private MatrixService matrixService;

    @BeforeEach
    void setUp() {
        matrixService = new MatrixService();
    }

    @Test
    void testInvertIdentityMatrix() {
        // Identity matrix should invert to itself
        double[][] identity = {
            {1, 0, 0},
            {0, 1, 0},
            {0, 0, 1}
        };

        MatrixRequest request = new MatrixRequest(identity, 4);
        MatrixResponse response = matrixService.invertMatrix(request);

        assertTrue(response.isSuccess());
        assertNotNull(response.getInverted());
        assertEquals(1.0, response.getDeterminant());
        assertArrayEquals(identity, response.getInverted());
    }

    @Test
    void testInvert2x2Matrix() {
        double[][] matrix = {
            {4, 7},
            {2, 6}
        };

        MatrixRequest request = new MatrixRequest(matrix, 4);
        MatrixResponse response = matrixService.invertMatrix(request);

        assertTrue(response.isSuccess());
        assertNotNull(response.getInverted());

        // Expected inverse: [0.6, -0.7], [-0.2, 0.4]
        assertEquals(0.6, response.getInverted()[0][0], 0.01);
        assertEquals(-0.7, response.getInverted()[0][1], 0.01);
        assertEquals(-0.2, response.getInverted()[1][0], 0.01);
        assertEquals(0.4, response.getInverted()[1][1], 0.01);
    }

    @Test
    void testInvert3x3Matrix() {
        double[][] matrix = {
            {1, 2, 3},
            {0, 1, 4},
            {5, 6, 0}
        };

        MatrixRequest request = new MatrixRequest(matrix, 4);
        MatrixResponse response = matrixService.invertMatrix(request);

        assertTrue(response.isSuccess());
        assertNotNull(response.getInverted());
        assertNotNull(response.getDeterminant());
        assertNotNull(response.getCalculationTime());
    }

    @Test
    void testNonInvertibleMatrix() {
        // Singular matrix (all zeros)
        double[][] singularMatrix = {
            {0, 0},
            {0, 0}
        };

        MatrixRequest request = new MatrixRequest(singularMatrix, 4);

        assertThrows(NonInvertibleMatrixException.class, () -> {
            matrixService.invertMatrix(request);
        });
    }

    @Test
    void testNonInvertibleMatrixWithZeroDeterminant() {
        // Rows are linearly dependent
        double[][] matrix = {
            {1, 2, 3},
            {2, 4, 6},
            {3, 6, 9}
        };

        MatrixRequest request = new MatrixRequest(matrix, 4);

        assertThrows(NonInvertibleMatrixException.class, () -> {
            matrixService.invertMatrix(request);
        });
    }

    @Test
    void testNonSquareMatrix() {
        double[][] nonSquare = {
            {1, 2, 3},
            {4, 5, 6}
        };

        MatrixRequest request = new MatrixRequest(nonSquare, 4);

        InvalidMatrixException exception = assertThrows(InvalidMatrixException.class, () -> {
            matrixService.invertMatrix(request);
        });

        assertTrue(exception.getMessage().contains("square"));
    }

    @Test
    void testNullMatrix() {
        MatrixRequest request = new MatrixRequest(null, 4);

        assertThrows(InvalidMatrixException.class, () -> {
            matrixService.invertMatrix(request);
        });
    }

    @Test
    void testEmptyMatrix() {
        double[][] emptyMatrix = new double[0][0];
        MatrixRequest request = new MatrixRequest(emptyMatrix, 4);

        assertThrows(InvalidMatrixException.class, () -> {
            matrixService.invertMatrix(request);
        });
    }

    @Test
    void testMatrixTooSmall() {
        double[][] tooSmall = {{1}};
        MatrixRequest request = new MatrixRequest(tooSmall, 4);

        InvalidMatrixException exception = assertThrows(InvalidMatrixException.class, () -> {
            matrixService.invertMatrix(request);
        });

        assertTrue(exception.getMessage().contains("between 2x2 and 10x10"));
    }

    @Test
    void testMatrixTooLarge() {
        double[][] tooLarge = new double[11][11];
        for (int i = 0; i < 11; i++) {
            for (int j = 0; j < 11; j++) {
                tooLarge[i][j] = (i == j) ? 1 : 0;
            }
        }

        MatrixRequest request = new MatrixRequest(tooLarge, 4);

        InvalidMatrixException exception = assertThrows(InvalidMatrixException.class, () -> {
            matrixService.invertMatrix(request);
        });

        assertTrue(exception.getMessage().contains("between 2x2 and 10x10"));
    }

    @Test
    void testMatrixWithInvalidValues() {
        double[][] matrixWithNaN = {
            {1, Double.NaN},
            {3, 4}
        };

        MatrixRequest request = new MatrixRequest(matrixWithNaN, 4);

        assertThrows(InvalidMatrixException.class, () -> {
            matrixService.invertMatrix(request);
        });
    }

    @Test
    void testMatrixWithInfinity() {
        double[][] matrixWithInf = {
            {1, 2},
            {3, Double.POSITIVE_INFINITY}
        };

        MatrixRequest request = new MatrixRequest(matrixWithInf, 4);

        assertThrows(InvalidMatrixException.class, () -> {
            matrixService.invertMatrix(request);
        });
    }

    @Test
    void testPrecisionRounding() {
        double[][] matrix = {
            {1, 2},
            {3, 4}
        };

        MatrixRequest request = new MatrixRequest(matrix, 2);
        MatrixResponse response = matrixService.invertMatrix(request);

        assertTrue(response.isSuccess());

        // Check that values are rounded to 2 decimal places
        for (double[] row : response.getInverted()) {
            for (double value : row) {
                String valueStr = String.valueOf(value);
                int decimalIndex = valueStr.indexOf('.');
                if (decimalIndex != -1) {
                    int decimalPlaces = valueStr.length() - decimalIndex - 1;
                    assertTrue(decimalPlaces <= 2);
                }
            }
        }
    }

    @Test
    void testIrregularMatrix() {
        double[][] irregular = {
            {1, 2, 3},
            {4, 5}  // Different length
        };

        MatrixRequest request = new MatrixRequest(irregular, 4);

        assertThrows(InvalidMatrixException.class, () -> {
            matrixService.invertMatrix(request);
        });
    }

    @Test
    void testNegativeValues() {
        double[][] matrix = {
            {-1, 2},
            {3, -4}
        };

        MatrixRequest request = new MatrixRequest(matrix, 4);
        MatrixResponse response = matrixService.invertMatrix(request);

        assertTrue(response.isSuccess());
        assertNotNull(response.getInverted());
    }

    @Test
    void testDecimalValues() {
        double[][] matrix = {
            {1.5, 2.5},
            {3.5, 4.5}
        };

        MatrixRequest request = new MatrixRequest(matrix, 4);
        MatrixResponse response = matrixService.invertMatrix(request);

        assertTrue(response.isSuccess());
        assertNotNull(response.getInverted());
    }
}
