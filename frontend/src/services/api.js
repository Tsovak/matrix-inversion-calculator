/**
 * API service for communicating with the backend.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

/**
 * Inverts a matrix using the backend API.
 *
 * @param {number[][]} matrix - The matrix to invert
 * @param {number} precision - Decimal precision for the result
 * @returns {Promise<Object>} The API response
 */
export async function invertMatrix(matrix, precision = 4) {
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
      error: error.message || 'Network error occurred',
      errorCode: 'NETWORK_ERROR',
    };
  }
}

/**
 * Checks the health of the backend service.
 *
 * @returns {Promise<Object>} Health status
 */
export async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`);
    return await response.json();
  } catch (error) {
    console.error('Health check failed:', error);
    return { status: 'DOWN', error: error.message };
  }
}
