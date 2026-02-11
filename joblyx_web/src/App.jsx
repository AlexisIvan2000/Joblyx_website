import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { ScrollToTop } from './hooks/useScrollToTop'
import { Home } from './screens/Home'
import { Terms } from './screens/Terms'
import { Privacy } from './screens/Privacy'
import { NotFound } from './screens/NotFound'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/conditions-utilisation" element={<Terms />} />
        <Route path="/politiques-confidentialité" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
