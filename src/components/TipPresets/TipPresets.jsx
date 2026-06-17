import './TipPresets.css'

/**
 * TipPresets
 * A row of quick-select buttons for common tip percentages.
 * Highlights the currently active preset.
 *
 * Props:
 *   selected  {string}   – Current tipPercentage value from form state
 *   onSelect  {function} – Callback when a preset is clicked; receives the number
 */

const PRESETS = [5, 10, 15, 18, 20, 25]

function TipPresets({ selected, onSelect }) {
  return (
    <div className="tip-presets" role="group" aria-label="Quick tip percentage presets">
      <span className="tip-presets__label" aria-hidden="true">
        Quick pick:
      </span>
      <div className="tip-presets__buttons">
        {PRESETS.map((value) => {
          const isActive = selected === String(value)
          return (
            <button
              key={value}
              type="button"
              id={`tip-preset-${value}`}
              className={`tip-preset-btn ${isActive ? 'tip-preset-btn--active' : ''}`}
              onClick={() => onSelect(value)}
              aria-pressed={isActive}
              aria-label={`Set tip to ${value}%`}
            >
              {value}%
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default TipPresets
