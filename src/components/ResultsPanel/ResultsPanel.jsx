import { formatCurrency } from '../../utils/formatters'
import './ResultsPanel.css'

/**
 * ResultsPanel
 * Displays the calculation output in a clean card layout.
 * Animates in when results are first shown.
 *
 * Props:
 *   results   {object} – { billAmount, tipAmount, grandTotal, perPerson }
 *   numPeople {number} – Number of people for contextual label
 */
function ResultsPanel({ results, numPeople }) {
  const { billAmount, tipAmount, grandTotal, perPerson } = results

  return (
    <div
      className="results"
      role="region"
      aria-label="Calculation results"
      aria-live="polite"
    >
      {/* Header row */}
      <div className="results__header">
        <h2 className="results__title">Breakdown</h2>
        <span className="results__people-badge">
          {numPeople} {numPeople === 1 ? 'person' : 'people'}
        </span>
      </div>

      {/* Summary items */}
      <div className="results__items">
        <ResultRow
          label="Total Bill"
          value={formatCurrency(billAmount)}
          sublabel="Before tip"
          variant="default"
        />
        <ResultRow
          label="Tip Amount"
          value={formatCurrency(tipAmount)}
          sublabel="Gratuity"
          variant="default"
        />
        <ResultRow
          label="Grand Total"
          value={formatCurrency(grandTotal)}
          sublabel="Bill + Tip"
          variant="default"
        />
      </div>

      {/* Hero: Amount Per Person */}
      <div className="results__hero" aria-label={`Each person pays ${formatCurrency(perPerson)}`}>
        <div className="results__hero-content">
          <p className="results__hero-label">Each person pays</p>
          <p className="results__hero-amount">{formatCurrency(perPerson)}</p>
          <p className="results__hero-sub">
            Split {numPeople === 1 ? 'evenly' : `${numPeople} ways`} · Grand total {formatCurrency(grandTotal)}
          </p>
        </div>
      </div>
    </div>
  )
}

/**
 * ResultRow
 * A single label → value row in the breakdown section.
 */
function ResultRow({ label, sublabel, value, variant }) {
  return (
    <div className={`result-row result-row--${variant}`}>
      <div className="result-row__labels">
        <span className="result-row__label">{label}</span>
        {sublabel && (
          <span className="result-row__sublabel">{sublabel}</span>
        )}
      </div>
      <span className="result-row__value">{value}</span>
    </div>
  )
}

export default ResultsPanel
