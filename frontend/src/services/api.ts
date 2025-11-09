/**
 * API service for communicating with the backend.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

/**
 * Matrix API response types
 */
export interface MatrixResponse {
  success: boolean;
  original?: number[][];
  inverted?: number[][];
  determinant?: number;
  calculationTime?: number;
  error?: string;
  errorCode?: string;
}

export interface HealthResponse {
  status: string;
  timestamp?: string;
  error?: string;
}

/**
 * Inverts a matrix using the backend API.
 */
export async function invertMatrix(matrix: number[][], precision: number = 4): Promise<MatrixResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/matrix/invert`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        matrix,
        precision,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.error || 'Failed to invert matrix',
        errorCode: data.errorCode,
      };
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error occurred',
      errorCode: 'NETWORK_ERROR',
    };
  }
}

/**
 * Checks the health of the backend service.
 */
export async function checkHealth(): Promise<HealthResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`);
    return await response.json();
  } catch (error) {
    console.error('Health check failed:', error);
    return {
      status: 'DOWN',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}
