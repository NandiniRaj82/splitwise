import './Header.css'

/**
 * Header Component
 * Top navigation bar with app branding.
 * Sticky on scroll; clean, minimal fintech style.
 */
function Header() {
  return (
    <header className="header" role="banner">
      <div className="header__inner">
        {/* Brand Logo + Name */}
        <a href="/" className="header__brand" aria-label="SplitEase — Home">
          <span className="header__logo" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="28" height="28" rx="7" fill="#2563EB" />
              <path d="M9 14h10M14 9v10" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <circle cx="14" cy="14" r="5" stroke="white" strokeWidth="1.5" />
            </svg>
          </span>
          <span className="header__name">SplitEase</span>
        </a>

        {/* Tagline badge */}
        <span className="header__badge">Bill Splitter</span>
      </div>
    </header>
  )
}

export default Header
