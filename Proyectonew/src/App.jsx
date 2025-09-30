import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Route,Routes} from 'react-router-dom'
import Login from './Login'
import { Perfil } from './Perfil'

function App() {
  
  return (
    <>
     <Routes>
      <Route path ='/' element={<Login />}/>
      <Route path='/perfil' element={<Perfil/>}/>
      
     </Routes>
    </>
  )
}

export default App
