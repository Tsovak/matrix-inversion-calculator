import { createSignal, For } from 'solid-js';
import {
  createEmptyMatrix,
  createRandomMatrix,
  createIdentityMatrix,
  isValidMatrixValue,
  parseMatrixValue,
} from '../utils/matrixHelpers';
import './MatrixInput.css';

/**
 * Matrix input component with size selection and cell editing.
 *
 * @param {Object} props
 * @param {number[][]} props.matrix - Current matrix
 * @param {Function} props.onMatrixChange - Callback when matrix changes
 * @param {number} props.size - Matrix size
 * @param {Function} props.onSizeChange - Callback when size changes
 */
export default function MatrixInput(props) {
  const [inputValues, setInputValues] = createSignal({});

  const handleSizeChange = (e) => {
    const newSize = parseInt(e.target.value);
    if (newSize >= 2 && newSize <= 10) {
      props.onSizeChange(newSize);
      props.onMatrixChange(createEmptyMatrix(newSize));
      setInputValues({});
    }
  };

  const handleCellChange = (row, col, value) => {
    const key = `${row}-${col}`;
    setInputValues({ ...inputValues(), [key]: value });

    if (isValidMatrixValue(value)) {
      const newMatrix = props.matrix.map((r, i) =>
        r.map((cell, j) => {
          if (i === row && j === col) {
            return parseMatrixValue(value);
          }
          return cell;
        })
      );
      props.onMatrixChange(newMatrix);
    }
  };

  const getCellValue = (row, col) => {
    const key = `${row}-${col}`;
    const inputValue = inputValues()[key];
    if (inputValue !== undefined) {
      return inputValue;
    }
    return props.matrix[row][col].toString();
  };

  const handleClearMatrix = () => {
    props.onMatrixChange(createEmptyMatrix(props.size));
    setInputValues({});
  };

  const handleRandomFill = () => {
    props.onMatrixChange(createRandomMatrix(props.size));
    setInputValues({});
  };

  const handleIdentityMatrix = () => {
    props.onMatrixChange(createIdentityMatrix(props.size));
    setInputValues({});
  };

  return (
    <div class="matrix-input-container">
      <div class="controls">
        <div class="control-group">
          <label for="matrix-size">Matrix Size:</label>
          <select
            id="matrix-size"
            value={props.size}
            onChange={handleSizeChange}
            aria-label="Select matrix size"
          >
            <For each={[2, 3, 4, 5, 6, 7, 8, 9, 10, 50, 1000]}>
              {(size) => (
                <option value={size}>{size}x{size}</option>
              )}
            </For>
          </select>
        </div>

        <div class="button-group">
          <button
            onClick={handleClearMatrix}
            class="btn btn-secondary"
            aria-label="Clear matrix"
          >
            Clear Matrix
          </button>
          <button
            onClick={handleRandomFill}
            class="btn btn-secondary"
            aria-label="Fill with random values"
          >
            Random Fill
          </button>
          <button
            onClick={handleIdentityMatrix}
            class="btn btn-secondary"
            aria-label="Create identity matrix"
          >
            Identity Matrix
          </button>
        </div>
      </div>

      <div class="matrix-table-wrapper">
        <table class="matrix-table" role="grid" aria-label="Matrix input">
          <tbody>
            <For each={props.matrix}>
              {(row, rowIndex) => (
                <tr role="row">
                  <For each={row}>
                    {(cell, colIndex) => (
                      <td role="gridcell">
                        <input
                          type="text"
                          value={getCellValue(rowIndex(), colIndex())}
                          onInput={(e) =>
                            handleCellChange(rowIndex(), colIndex(), e.target.value)
                          }
                          class="matrix-cell"
                          aria-label={`Cell ${rowIndex() + 1},${colIndex() + 1}`}
                          inputmode="decimal"
                        />
                      </td>
                    )}
                  </For>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>
    </div>
  );
}
