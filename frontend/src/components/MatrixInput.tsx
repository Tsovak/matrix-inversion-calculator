import { createSignal, For, Show } from 'solid-js';
import {
  createEmptyMatrix,
  createRandomMatrix,
  createIdentityMatrix,
  isValidMatrixValue,
  parseMatrixValue,
} from '../utils/matrixHelpers';
import './MatrixInput.css';

interface MatrixInputProps {
  matrix: number[][];
  onMatrixChange: (matrix: number[][]) => void;
  size: number;
  onSizeChange: (size: number) => void;
}

interface InputValues {
  [key: string]: string;
}

/**
 * Matrix input component with size selection and cell editing.
 * For large matrices (>10), uses text input instead of table.
 */
export default function MatrixInput(props: MatrixInputProps) {
  const [inputValues, setInputValues] = createSignal<InputValues>({});
  const [textInput, setTextInput] = createSignal<string>('');
  const [parseError, setParseError] = createSignal<string>('');

  const handleSizeChange = (e: Event) => {
    const target = e.target as HTMLSelectElement;
    const newSize = parseInt(target.value);
    if (newSize >= 2 && newSize <= 1000) {
      props.onSizeChange(newSize);
      props.onMatrixChange(createEmptyMatrix(newSize));
      setInputValues({});
      setTextInput('');
      setParseError('');
    }
  };

  const handleCellChange = (row: number, col: number, value: string) => {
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

  const getCellValue = (row: number, col: number): string => {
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
    setTextInput('');
    setParseError('');
  };

  const handleRandomFill = () => {
    const randomMatrix = createRandomMatrix(props.size);
    props.onMatrixChange(randomMatrix);
    setInputValues({});
    if (props.size > 10) {
      setTextInput(JSON.stringify(randomMatrix, null, 2));
    }
    setParseError('');
  };

  const handleIdentityMatrix = () => {
    const identityMatrix = createIdentityMatrix(props.size);
    props.onMatrixChange(identityMatrix);
    setInputValues({});
    if (props.size > 10) {
      setTextInput(JSON.stringify(identityMatrix, null, 2));
    }
    setParseError('');
  };

  // Handle text input for large matrices
  const handleTextInputChange = (e: Event) => {
    const target = e.target as HTMLTextAreaElement;
    const value = target.value;
    setTextInput(value);
    setParseError('');

    if (!value.trim()) {
      props.onMatrixChange(createEmptyMatrix(props.size));
      return;
    }

    try {
      // Try parsing as JSON
      const parsed = JSON.parse(value);

      if (!Array.isArray(parsed) || !Array.isArray(parsed[0])) {
        throw new Error('Invalid matrix format');
      }

      if (parsed.length !== props.size || parsed[0].length !== props.size) {
        setParseError(`Matrix must be ${props.size}×${props.size}`);
        return;
      }

      // Validate all values are numbers
      for (let i = 0; i < parsed.length; i++) {
        if (parsed[i].length !== props.size) {
          setParseError('All rows must have the same length');
          return;
        }
        for (let j = 0; j < parsed[i].length; j++) {
          if (typeof parsed[i][j] !== 'number' || !isFinite(parsed[i][j])) {
            setParseError(`Invalid number at position [${i}][${j}]`);
            return;
          }
        }
      }

      props.onMatrixChange(parsed);
      setParseError('');
    } catch (err) {
      // Try parsing as CSV
      try {
        const lines = value.trim().split('\n');
        if (lines.length !== props.size) {
          setParseError(`Matrix must have ${props.size} rows`);
          return;
        }

        const matrix: number[][] = [];
        for (const line of lines) {
          const values = line.split(',').map(v => parseFloat(v.trim()));
          if (values.length !== props.size) {
            setParseError(`All rows must have ${props.size} columns`);
            return;
          }
          if (values.some(v => isNaN(v) || !isFinite(v))) {
            setParseError('All values must be valid numbers');
            return;
          }
          matrix.push(values);
        }

        props.onMatrixChange(matrix);
        setParseError('');
      } catch (csvErr) {
        setParseError('Invalid format. Use JSON array or CSV');
      }
    }
  };

  const handleFileUpload = (e: Event) => {
    const target = e.target as HTMLInputElement;
    const file = target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setTextInput(content);
      // Trigger parsing
      const fakeEvent = { target: { value: content } } as any;
      handleTextInputChange(fakeEvent);
    };
    reader.readAsText(file);
  };

  const downloadTemplate = () => {
    const template = createEmptyMatrix(props.size);
    const json = JSON.stringify(template, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `matrix-template-${props.size}x${props.size}.json`;
    link.click();
    URL.revokeObjectURL(url);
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

      <Show when={props.size > 10}>
        <div class="large-matrix-warning">
          ⚠️ Large matrix detected ({props.size}×{props.size}). Use text input or file upload for better performance.
        </div>
      </Show>

      <Show when={props.size <= 10}>
        <div class="matrix-table-wrapper">
          <table class="matrix-table" role="grid" aria-label="Matrix input">
            <tbody>
              <For each={props.matrix}>
                {(row, rowIndex) => (
                  <tr role="row">
                    <For each={row}>
                      {(_cell, colIndex) => (
                        <td role="gridcell">
                          <input
                            type="text"
                            value={getCellValue(rowIndex(), colIndex())}
                            onInput={(e) =>
                              handleCellChange(rowIndex(), colIndex(), e.currentTarget.value)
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
      </Show>

      <Show when={props.size > 10}>
        <div class="large-matrix-input">
          <div class="input-method-buttons">
            <button onClick={downloadTemplate} class="btn btn-secondary">
              📥 Download Template
            </button>
            <label class="btn btn-secondary file-upload-label">
              📤 Upload File
              <input
                type="file"
                accept=".json,.csv,.txt"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
            </label>
          </div>

          <div class="text-input-section">
            <label for="matrix-text-input">
              Enter matrix as JSON array or CSV (comma-separated values):
            </label>
            <textarea
              id="matrix-text-input"
              value={textInput()}
              onInput={handleTextInputChange}
              placeholder={`Example JSON:\n[\n  [1, 0, 0],\n  [0, 1, 0],\n  [0, 0, 1]\n]\n\nOr CSV:\n1,0,0\n0,1,0\n0,0,1`}
              rows={Math.min(props.size + 2, 20)}
              class="matrix-text-input"
            />
            <Show when={parseError()}>
              <div class="parse-error" role="alert">
                ❌ {parseError()}
              </div>
            </Show>
            <Show when={!parseError() && textInput().trim()}>
              <div class="parse-success">
                ✓ Matrix parsed successfully
              </div>
            </Show>
          </div>

          <div class="format-help">
            <details>
              <summary>Format Help</summary>
              <div class="help-content">
                <p><strong>JSON Format:</strong></p>
                <pre>[[1, 2], [3, 4]]</pre>
                <p><strong>CSV Format:</strong></p>
                <pre>1,2{'\n'}3,4</pre>
                <p>Values can be integers or decimals (positive or negative).</p>
              </div>
            </details>
          </div>
        </div>
      </Show>
    </div>
  );
}
