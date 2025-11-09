import { For, Show, createSignal, createEffect } from 'solid-js';
import {
  formatMatrixValue,
  copyMatrixToClipboard,
  downloadMatrixAsJSON,
  downloadMatrixAsCSV,
} from '../utils/matrixHelpers';
import { MatrixResponse } from '../services/api';
import './MatrixOutput.css';

interface MatrixOutputProps {
  result: MatrixResponse | null;
  loading: boolean;
}

/**
 * Matrix output component displaying the inverted matrix with mathematical notation.
 */
export default function MatrixOutput(props: MatrixOutputProps) {
  const [copied, setCopied] = createSignal(false);
  let matrixDisplayRef: HTMLDivElement | undefined;
  let matrixTableRef: HTMLTableElement | undefined;

  // Update bracket scale based on table height
  createEffect(() => {
    if (props.result?.success && matrixTableRef && matrixDisplayRef) {
      setTimeout(() => {
        const tableHeight = matrixTableRef!.offsetHeight;
        const scale = Math.max(1, tableHeight / 40);
        matrixDisplayRef!.style.setProperty('--bracket-scale', scale.toString());
      }, 50);
    }
  });

  const handleCopy = async () => {
    if (props.result?.inverted) {
      await copyMatrixToClipboard(props.result.inverted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadJSON = () => {
    if (props.result?.inverted) {
      downloadMatrixAsJSON(props.result.inverted, 'inverted-matrix.json');
    }
  };

  const handleDownloadCSV = () => {
    if (props.result?.inverted) {
      downloadMatrixAsCSV(props.result.inverted, 'inverted-matrix.csv');
    }
  };

  return (
    <div class="matrix-output-container">
      <h2>Result</h2>

      <Show when={props.loading}>
        <div class="loading-state">
          <div class="spinner-container">
            <div class="spinner"></div>
          </div>
          <p>Calculating matrix inverse...</p>
        </div>
      </Show>

      <Show when={!props.loading && props.result}>
        <Show when={props.result!.success}>
          <div class="success-state">
            <div class="matrix-display" ref={matrixDisplayRef} role="region" aria-label="Inverted matrix">
              <div class="matrix-bracket left">(</div>
              <table class="output-matrix" ref={matrixTableRef}>
                <tbody>
                  <For each={props.result!.inverted}>
                    {(row) => (
                      <tr>
                        <For each={row}>
                          {(cell) => (
                            <td class="matrix-cell">
                              {formatMatrixValue(cell, 4)}
                            </td>
                          )}
                        </For>
                      </tr>
                    )}
                  </For>
                </tbody>
              </table>
              <div class="matrix-bracket right">)</div>
            </div>

            <div class="result-info">
              <div class="info-item">
                <span class="label">Determinant:</span>
                <span class="value">{formatMatrixValue(props.result!.determinant!, 4)}</span>
              </div>
              <div class="info-item">
                <span class="label">Calculation Time:</span>
                <span class="value">{props.result!.calculationTime}ms</span>
              </div>
            </div>

            <div class="action-buttons">
              <button
                onClick={handleCopy}
                class="btn btn-primary"
                aria-label="Copy to clipboard"
              >
                {copied() ? 'Copied!' : 'Copy to Clipboard'}
              </button>
              <button
                onClick={handleDownloadJSON}
                class="btn btn-secondary"
                aria-label="Download as JSON"
              >
                Download JSON
              </button>
              <button
                onClick={handleDownloadCSV}
                class="btn btn-secondary"
                aria-label="Download as CSV"
              >
                Download CSV
              </button>
            </div>
          </div>
        </Show>

        <Show when={!props.result!.success}>
          <div class="error-state" role="alert">
            <div class="error-icon">⚠️</div>
            <h3>Matrix is Not Invertible</h3>
            <p class="error-message">{props.result!.error}</p>
            <p class="error-code">Error Code: {props.result!.errorCode}</p>
            <div class="error-help">
              <p>Common reasons:</p>
              <ul>
                <li>The matrix determinant is zero</li>
                <li>Rows or columns are linearly dependent</li>
                <li>The matrix is singular</li>
              </ul>
            </div>
          </div>
        </Show>
      </Show>

      <Show when={!props.loading && !props.result}>
        <div class="empty-state">
          <p>Enter a matrix and click "Calculate Inverse" to see the result.</p>
        </div>
      </Show>
    </div>
  );
}
