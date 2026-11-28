import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Writings from './pages/Writings'
import Article from './pages/Article'
import Works from './pages/Works'
import About from './pages/About'
import Login from './pages/Login'
import Admin from './pages/Admin'

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        {/* Public Routes with Navbar & Footer */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/writings" element={<Layout><Writings /></Layout>} />
        <Route path="/writings/:slug" element={<Layout><Article /></Layout>} />
        <Route path="/works" element={<Layout><Works /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        
        {/* Admin Routes without Navbar & Footer */}
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  )
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default App
