import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Login from './Authentication/Login.jsx'
import SignUp from './Authentication/SignUp.jsx';
import Dashboard from './Pages/Dashboard.jsx';
import ManageTickets from './Pages/ManageTickets.jsx';
import Report from './Pages/Report.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<App />} />
      <Route path='/login' element={<Login />} />
      <Route path='/SignUp' element={<SignUp />} />
      <Route path='/dashboard' element={<Dashboard />} />
      <Route path='/manage-tickets' element={<ManageTickets />} />
      <Route path='/reports' element={<Report />} />
    </Routes>
  </BrowserRouter>
)
