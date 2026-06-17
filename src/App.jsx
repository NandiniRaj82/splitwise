import BillCalculator from './components/BillCalculator/BillCalculator'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import './styles/index.css'

/**
 * Root Application Component
 * Composes the full-page layout: Header → Calculator → Footer
 */
function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="main-content" role="main">
        <BillCalculator />
      </main>
      <Footer />
    </div>
  )
}

export default App
