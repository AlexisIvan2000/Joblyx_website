import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { LanguageProvider } from './i18n/LanguageContext'
import { ScrollToTop } from './hooks/useScrollToTop'
import { Home } from './screens/Home'
import { Terms } from './screens/Terms'
import { Privacy } from './screens/Privacy'
import { NotFound } from './screens/NotFound'

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/conditions-utilisation" element={<Terms />} />
          <Route path="/politiques-confidentialité" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
