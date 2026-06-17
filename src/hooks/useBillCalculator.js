import { useState, useCallback } from 'react'

/**
 * useBillCalculator
 * Encapsulates all state and business logic for the Split Bill Calculator.
 * Returns form state, validation errors, calculation results, and handler functions.
 */

// ─── Initial State ────────────────────────────────────────────
const INITIAL_FORM = {
  billAmount: '',
  numPeople: '',
  tipPercentage: '',
}

const INITIAL_RESULTS = {
  tipAmount: null,
  grandTotal: null,
  perPerson: null,
  billAmount: null,
}

const INITIAL_ERRORS = {
  billAmount: '',
  numPeople: '',
  tipPercentage: '',
}

// ─── Validation Rules ─────────────────────────────────────────
function validateForm(form) {
  const errors = { ...INITIAL_ERRORS }
  let isValid = true

  // Bill amount validation
  const bill = parseFloat(form.billAmount)
  if (!form.billAmount.trim()) {
    errors.billAmount = 'Bill amount is required.'
    isValid = false
  } else if (isNaN(bill) || bill <= 0) {
    errors.billAmount = 'Enter a valid positive amount.'
    isValid = false
  } else if (bill > 1_000_000) {
    errors.billAmount = 'Amount seems too large. Please double-check.'
    isValid = false
  }

  // Number of people validation
  const people = parseInt(form.numPeople, 10)
  if (!form.numPeople.trim()) {
    errors.numPeople = 'Number of people is required.'
    isValid = false
  } else if (isNaN(people) || people < 1) {
    errors.numPeople = 'Must be at least 1 person.'
    isValid = false
  } else if (people > 500) {
    errors.numPeople = 'Max 500 people supported.'
    isValid = false
  }

  // Tip percentage validation (optional field — defaults to 0 if empty)
  const tip = parseFloat(form.tipPercentage)
  if (form.tipPercentage.trim() !== '') {
    if (isNaN(tip) || tip < 0) {
      errors.tipPercentage = 'Tip must be 0% or higher.'
      isValid = false
    } else if (tip > 100) {
      errors.tipPercentage = 'Tip cannot exceed 100%.'
      isValid = false
    }
  }

  return { errors, isValid }
}

// ─── Calculation Logic ────────────────────────────────────────
function calculate(form) {
  const bill = parseFloat(form.billAmount)
  const people = parseInt(form.numPeople, 10)
  const tipPct = form.tipPercentage.trim() === '' ? 0 : parseFloat(form.tipPercentage)

  const tipAmount = bill * (tipPct / 100)
  const grandTotal = bill + tipAmount
  const perPerson = grandTotal / people

  return {
    billAmount: bill,
    tipAmount,
    grandTotal,
    perPerson,
  }
}

// ─── Hook ─────────────────────────────────────────────────────
export function useBillCalculator() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState(INITIAL_ERRORS)
  const [results, setResults] = useState(INITIAL_RESULTS)
  const [hasCalculated, setHasCalculated] = useState(false)
  const [touched, setTouched] = useState({})

  /**
   * Handle any input field change.
   * Clears individual error as the user types (for a responsive feel).
   */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))

    // Clear field error on change so the user gets instant positive feedback
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }, [errors])

  /**
   * Mark a field as touched on blur to enable per-field validation feedback.
   */
  const handleBlur = useCallback((e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
  }, [])

  /**
   * Run full validation and calculate if valid.
   */
  const handleCalculate = useCallback(() => {
    // Mark all fields as touched so errors show
    setTouched({ billAmount: true, numPeople: true, tipPercentage: true })

    const { errors: validationErrors, isValid } = validateForm(form)
    setErrors(validationErrors)

    if (!isValid) return

    const computed = calculate(form)
    setResults(computed)
    setHasCalculated(true)
  }, [form])

  /**
   * Reset everything back to initial state.
   */
  const handleReset = useCallback(() => {
    setForm(INITIAL_FORM)
    setErrors(INITIAL_ERRORS)
    setResults(INITIAL_RESULTS)
    setHasCalculated(false)
    setTouched({})
  }, [])

  /**
   * Quick-set tip percentage from preset buttons.
   */
  const setTipPreset = useCallback((value) => {
    setForm((prev) => ({ ...prev, tipPercentage: String(value) }))
    setErrors((prev) => ({ ...prev, tipPercentage: '' }))
  }, [])

  return {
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
  }
}
