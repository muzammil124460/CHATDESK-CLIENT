
import './App.css'
import LandingPage from './landing/LandingPage'
import ChatDashboard from './dashboard/ChatDashboard'
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  return (
  //  <LandingPage/>

  <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/auth/success" element={<ChatDashboard />} />
      </Routes>
    </BrowserRouter>  
  
  )
}

export default App
