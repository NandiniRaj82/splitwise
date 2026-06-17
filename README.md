# SplitEase — Bill Splitter & Tip Calculator

A production-ready, fintech-inspired split bill calculator built with **React** and **Vite**. Designed for real-world use and portfolio showcasing.

![SplitEase Preview](https://img.shields.io/badge/SplitEase-Live-2563eb?style=for-the-badge&logo=vercel)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## ✨ Features

- **Instant calculation** — Results appear immediately after clicking Calculate
- **Real-time validation** — Per-field error messages with accessible `aria-live` regions
- **Quick tip presets** — One-click 5%, 10%, 15%, 18%, 20%, 25% presets
- **Keyboard accessible** — Full keyboard navigation and WCAG 2.1 AA compliance
- **Responsive design** — Optimized for mobile, tablet, and desktop
- **Professional UI** — Clean fintech aesthetic using Inter font; no gimmicky effects

## 📐 Project Structure

```
src/
├── components/
│   ├── BillCalculator/      # Main feature component
│   │   ├── BillCalculator.jsx
│   │   └── BillCalculator.css
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.css
│   ├── Footer/
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── InputField/          # Reusable accessible input
│   │   ├── InputField.jsx
│   │   └── InputField.css
│   ├── TipPresets/          # Quick-pick tip buttons
│   │   ├── TipPresets.jsx
│   │   └── TipPresets.css
│   └── ResultsPanel/        # Calculation results display
│       ├── ResultsPanel.jsx
│       └── ResultsPanel.css
├── hooks/
│   └── useBillCalculator.js # All state + logic encapsulated
├── utils/
│   └── formatters.js        # Currency & percent helpers
├── styles/
│   └── index.css            # Global design system tokens
├── App.jsx
└── main.jsx
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/splitease.git

# Navigate into the project
cd splitease

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
```

The output will be in the `dist/` directory.

### Preview Production Build Locally

```bash
npm run preview
```

---

## ☁️ Deploying to Vercel

### Option 1 — Vercel CLI (Recommended)

```bash
# Install Vercel CLI globally (if not already installed)
npm install -g vercel

# Deploy from the project root
vercel

# Follow the prompts. For production:
vercel --prod
```

### Option 2 — Vercel Dashboard (Zero-config)

1. Push your code to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your repository.
4. Vercel auto-detects Vite. Leave all settings as-is.
5. Click **Deploy**.

> The included `vercel.json` handles SPA routing automatically.

---

## 🧮 How It Works

| Input | Description |
|---|---|
| Total Bill Amount | The pre-tip bill total (USD) |
| Number of People | How many people are splitting |
| Tip Percentage | Gratuity percentage (optional, defaults to 0%) |

| Output | Formula |
|---|---|
| Tip Amount | `Bill × (Tip% / 100)` |
| Grand Total | `Bill + Tip Amount` |
| Amount Per Person | `Grand Total ÷ People` |

---

## ♿ Accessibility

- All form inputs have associated `<label>` elements
- Error messages use `role="alert"` and `aria-live="polite"`
- Buttons have descriptive `aria-label` attributes
- Tip preset buttons use `aria-pressed` for toggle state
- Full keyboard navigation support
- Visible focus indicators that meet WCAG 2.1 AA contrast requirements

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI component framework |
| Vite 5 | Build tool and dev server |
| Vanilla CSS | Styling (no utility frameworks) |
| Inter (Google Fonts) | Typography |
| Vercel | Deployment |

---

## 👤 Author

**Nandini Raj**  
📧 [your-email@example.com](mailto:your-email@example.com)

---

## 🦸 Built for Digital Heroes

This project was built for [Digital Heroes Co](https://digitalheroesco.com).

---

## 📄 License

This project is licensed under the MIT License.
