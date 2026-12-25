import { MotionConfig } from "framer-motion"
import { Navigate, Route, Routes } from "react-router-dom"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0a0a0c] text-zinc-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
