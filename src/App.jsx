import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import EmailVerify from './pages/EmailVerify'
import ResetPassword from './pages/ResetPassword'
import { ToastContainer } from 'react-toastify';
import Dashboard from './pages/Dashboard'
import Indashboard from './pages/Indashboard'
import Managedash from './pages/Managedash'
import Adddash from './pages/Adddash'

const App = () => {
  return (
    <div>
      <ToastContainer/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/email-verify' element={<EmailVerify/>}/>
        <Route path='/reset-password' element={<ResetPassword/>}/>
        
  <Route path="/dashboard" element={<Dashboard />}>
  <Route index element={<Indashboard />} />   {/* default when /dashboard */}
  <Route path="indashboard" element={<Indashboard />} />
  <Route path="adddash" element={<Adddash />} />
  <Route path="managedash" element={<Managedash />} />
</Route>

      </Routes>
    </div>
  )
}

export default App