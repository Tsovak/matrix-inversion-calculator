import { createSignal } from 'solid-js';
import MatrixInput from './MatrixInput';
import MatrixOutput from './MatrixOutput';
import { invertMatrix, MatrixResponse } from '../services/api';
import { createEmptyMatrix } from '../utils/matrixHelpers';
import './Calculator.css';

/**
 * Main calculator component that orchestrates matrix input and output.
 */
export default function Calculator() {
  const [size, setSize] = createSignal<number>(3);
  const [matrix, setMatrix] = createSignal<number[][]>(createEmptyMatrix(3));
  const [result, setResult] = createSignal<MatrixResponse | null>(null);
  const [loading, setLoading] = createSignal<boolean>(false);

  const handleCalculate = async () => {
    setLoading(true);
    setResult(null);

    try {
      const response = await invertMatrix(matrix(), 4);
      setResult(response);
    } catch (error) {
      setResult({
        success: false,
        error: 'An unexpected error occurred',
        errorCode: 'UNKNOWN_ERROR',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSizeChange = (newSize: number) => {
    setSize(newSize);
    setResult(null);
  };

  const handleMatrixChange = (newMatrix: number[][]) => {
    setMatrix(newMatrix);
    setResult(null);
  };

  return (
    <div class="calculator-container">
      <header class="calculator-header">
        <h1>Matrix Inversion Calculator</h1>
        <p>Calculate the inverse of square matrices (2×2 to 1000×1000)</p>
      </header>

      <div class="calculator-content">
        <div class="input-section">
          <h2>Input Matrix</h2>
          <MatrixInput
            matrix={matrix()}
            onMatrixChange={handleMatrixChange}
            size={size()}
            onSizeChange={handleSizeChange}
          />
          <button
            onClick={handleCalculate}
            class="btn btn-calculate"
            disabled={loading()}
            aria-label="Calculate inverse"
          >
            {loading() ? 'Calculating...' : 'Calculate Inverse'}
          </button>
        </div>

        <div class="output-section">
          <MatrixOutput result={result()} loading={loading()} />
        </div>
      </div>

      <footer class="calculator-footer">
        <p>
          Powered by <strong>Apache Commons Math</strong> • Built with{' '}
          <strong>SolidJS</strong> and <strong>Spring Boot</strong>
        </p>
      </footer>
    </div>
  );
}
