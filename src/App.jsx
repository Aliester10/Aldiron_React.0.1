import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/templates/MainLayout/MainLayout'
import Home from './components/pages/Home/Home'
import About from './components/pages/About/About'
import Services from './components/pages/Services/Services'
import News from './components/pages/News/News'
import Contact from './components/pages/Contact/Contact'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<MainLayout />}> 
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="news" element={<News />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </AppProvider>
  )
}

export default App