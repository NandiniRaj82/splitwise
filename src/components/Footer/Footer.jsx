import './Footer.css'

/**
 * Footer Component
 * Displays author info (Nandini Raj), contact email,
 * and the mandatory "Built for Digital Heroes" CTA button.
 */
function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        {/* Divider */}
        <div className="footer__divider" aria-hidden="true" />

        <div className="footer__content">
          {/* Author Info */}
          <div className="footer__author">
            <p className="footer__name">Nandini Raj</p>
            <a
              href="mailto:nandiniraj175@gmail.com"
              className="footer__email"
              aria-label="Send email to Nandini Raj"
            >
              nandiniraj175@gmail.com
            </a>
          </div>

          {/* CTA Button */}
          <a
            id="digital-heroes-btn"
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__cta"
            aria-label="Visit Digital Heroes Co website"
          >
            Built for Digital Heroes
            <svg
              className="footer__cta-icon"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2.5 7h9M7.5 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <p className="footer__copyright">
          © {new Date().getFullYear()} SplitEase. Built with React & Vite.
        </p>
      </div>
    </footer>
  )
}

export default Footer
