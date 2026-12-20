
import './App.css'
import LandingPage from './landing/LandingPage'
import ChatDashboard from './dashboard/ChatDashboard'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Privacy from './landing/privacy';

function App() {

  return (
  //  <LandingPage/>

  <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/auth/success" element={<ChatDashboard />} />
        <Route path="/privacy" element={<Privacy />} />

      </Routes>
    </BrowserRouter>  
  
  )
}

export default App
