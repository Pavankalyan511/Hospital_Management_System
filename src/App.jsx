import { useState } from 'react'

import Login from './Login'
import Doctors from './Doctors'
import Patients from './Patients'
import Home from './Home'
import Navbar from './Navbar'
import NotFound from './NotFound'
import SinglePatient from './SinglePatient'
import SingleDoctor from './SingleDoctor'
import ProtectedRoute from './ProtectedRoute'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return(
    <>
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/Doctors' element={
          <ProtectedRoute>
            <Doctors/>
          </ProtectedRoute>
        }/> 
        <Route path='/Patients' element={
          <ProtectedRoute>
            <Patients/>
          </ProtectedRoute>
        }/>
        <Route path='/Patients/:id' element={<SinglePatient/>}/>
        <Route path='/Doctors/:id' element={<SingleDoctor/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App