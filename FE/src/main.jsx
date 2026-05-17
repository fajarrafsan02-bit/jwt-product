import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './pages/register'
import Login from './pages/Login'
import LandingPage from './pages/LandingPage'
import ProtectedRoute from './utils/Protected'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/' element=
          {<ProtectedRoute>
            <LandingPage />
          </ProtectedRoute>} />

      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
