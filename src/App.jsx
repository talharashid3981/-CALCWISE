// App.jsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './layoutes/Header'
import Footer from './layoutes/Foooter'
import HomePage from './pages/HomePage'
import FixedPointSolver from './pages/FixedPointSolver'
import MethodsPage from './pages/MethodsPage'
import MethodDetails from './pages/MethodDetails'
import ComingSoon from './pages/ComingSoon'

const App = () => {
  return (
    <Router>
      <div className="app min-h-screen flex flex-col">
        <Header />
        <main className="main-content ">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/methods" element={<MethodsPage />} />
            <Route path="/method/:methodId" element={<MethodDetails />} />
            <Route path="/fixed-point" element={<FixedPointSolver />} />
            <Route path="/coming-soon" element={<ComingSoon />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App