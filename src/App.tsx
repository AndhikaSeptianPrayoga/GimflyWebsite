import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Portfolio } from './pages/Portfolio'
import { PortfolioDetail } from './pages/PortfolioDetail'
import { Academy } from './pages/Academy'
import { News } from './pages/News'
import { NewsDetail } from './pages/NewsDetail'

function App() {
  return (
    <Router>
      <div className="page">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:id" element={<PortfolioDetail />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
