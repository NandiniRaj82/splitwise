import { useBillCalculator } from '../../hooks/useBillCalculator'
import InputField from '../InputField/InputField'
import TipPresets from '../TipPresets/TipPresets'
import ResultsPanel from '../ResultsPanel/ResultsPanel'
import './BillCalculator.css'

/**
 * BillCalculator
 * The main feature component. Composes the form, tip presets,
 * action buttons, and results panel into a single card layout.
 */
function BillCalculator() {
  const {
    form,
    errors,
    results,
    hasCalculated,
    touched,
    handleChange,
    handleBlur,
    handleCalculate,
    handleReset,
    setTipPreset,
  } = useBillCalculator()

  /**
   * Handle form submission via keyboard (Enter key on any field
   * or explicit button press).
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    handleCalculate()
  }

  return (
    <section className="calculator" aria-labelledby="calculator-title">
      {/* ── Page Heading ─────────────────────────────────── */}
      <div className="calculator__heading">
        <h1 id="calculator-title" className="calculator__title">
          Split Bill Calculator
        </h1>
        <p className="calculator__subtitle">
          Enter the bill details below to instantly calculate the tip,
          grand total, and each person's share.
        </p>
      </div>

      {/* ── Form Card ────────────────────────────────────── */}
      <div className="calculator__card">
        <form
          id="bill-form"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Bill calculator form"
        >
          <div className="calculator__fields">
            {/* Bill Amount */}
            <InputField
              id="billAmount"
              name="billAmount"
              label="Total Bill Amount"
              type="number"
              placeholder="0.00"
              value={form.billAmount}
              error={touched.billAmount ? errors.billAmount : ''}
              onChange={handleChange}
              onBlur={handleBlur}
              prefix="$"
              min="0"
              step="0.01"
              autoFocus
              aria-describedby="billAmount-help"
            />

            {/* Number of People */}
            <InputField
              id="numPeople"
              name="numPeople"
              label="Number of People"
              type="number"
              placeholder="1"
              value={form.numPeople}
              error={touched.numPeople ? errors.numPeople : ''}
              onChange={handleChange}
              onBlur={handleBlur}
              prefix="👤"
              min="1"
              step="1"
              aria-describedby="numPeople-help"
            />

            {/* Tip Percentage */}
            <div className="calculator__tip-section">
              <InputField
                id="tipPercentage"
                name="tipPercentage"
                label="Tip Percentage"
                type="number"
                placeholder="15"
                value={form.tipPercentage}
                error={touched.tipPercentage ? errors.tipPercentage : ''}
                onChange={handleChange}
                onBlur={handleBlur}
                suffix="%"
                min="0"
                max="100"
                step="1"
                hint="Optional — defaults to 0% if left blank"
                aria-describedby="tipPercentage-help"
              />
              {/* Quick-select tip presets */}
              <TipPresets
                selected={form.tipPercentage}
                onSelect={setTipPreset}
              />
            </div>
          </div>

          {/* ── Action Buttons ──────────────────────────── */}
          <div className="calculator__actions">
            <button
              id="calculate-btn"
              type="submit"
              className="btn btn--primary"
              aria-label="Calculate bill split"
            >
              Calculate
            </button>
            <button
              id="reset-btn"
              type="button"
              className="btn btn--ghost"
              onClick={handleReset}
              aria-label="Reset all fields"
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* ── Results Panel ────────────────────────────────── */}
      {hasCalculated && (
        <ResultsPanel results={results} numPeople={parseInt(form.numPeople, 10)} />
      )}
    </section>
  )
}

export default BillCalculator
