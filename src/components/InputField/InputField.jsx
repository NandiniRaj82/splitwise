import './InputField.css'

/**
 * InputField
 * Reusable, accessible form field with label, optional prefix/suffix,
 * inline error message, and hint text.
 *
 * Props:
 *   id          {string}   – Unique field identifier (required)
 *   name        {string}   – HTML name attribute (required)
 *   label       {string}   – Visible label text (required)
 *   type        {string}   – Input type (default: 'text')
 *   value       {string}   – Controlled value
 *   placeholder {string}   – Placeholder text
 *   error       {string}   – Error message (empty string = no error)
 *   hint        {string}   – Optional helper text below the input
 *   prefix      {string}   – Symbol before the input (e.g. '$')
 *   suffix      {string}   – Symbol after the input (e.g. '%')
 *   onChange    {function} – Change handler
 *   onBlur      {function} – Blur handler
 *   ...rest                – Any other native input attributes
 */
function InputField({
  id,
  name,
  label,
  type = 'text',
  value,
  placeholder,
  error,
  hint,
  prefix,
  suffix,
  onChange,
  onBlur,
  ...rest
}) {
  const hasError = Boolean(error)
  const errorId = `${id}-error`
  const hintId = `${id}-hint`

  // Build aria-describedby value only for existing elements
  const describedBy = [
    error ? errorId : null,
    hint ? hintId : null,
  ]
    .filter(Boolean)
    .join(' ') || undefined

  return (
    <div className={`input-field ${hasError ? 'input-field--error' : ''}`}>
      {/* Label */}
      <label htmlFor={id} className="input-field__label">
        {label}
      </label>

      {/* Input wrapper (handles prefix/suffix absolutely) */}
      <div className="input-field__wrapper">
        {prefix && (
          <span className="input-field__prefix" aria-hidden="true">
            {prefix}
          </span>
        )}

        <input
          id={id}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={hasError}
          aria-describedby={describedBy}
          className={`input-field__input ${prefix ? 'input-field__input--has-prefix' : ''} ${suffix ? 'input-field__input--has-suffix' : ''}`}
          {...rest}
        />

        {suffix && (
          <span className="input-field__suffix" aria-hidden="true">
            {suffix}
          </span>
        )}
      </div>

      {/* Inline error message */}
      {hasError && (
        <p
          id={errorId}
          className="input-field__error"
          role="alert"
          aria-live="polite"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <circle cx="6" cy="6" r="5.5" stroke="currentColor" />
            <path d="M6 4v2.5M6 8v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          {error}
        </p>
      )}

      {/* Hint text */}
      {hint && !hasError && (
        <p id={hintId} className="input-field__hint">
          {hint}
        </p>
      )}
    </div>
  )
}

export default InputField
