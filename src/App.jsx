import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Home from './components/Home'
import Create from './components/Create'
import Update from './components/Update'
import Details from './components/Details'


function App() {
  
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/create" element={<Create />}></Route>
      <Route path="/user/:id" element={<Update />}></Route>
      <Route path="/user/Details/:id" element={<Details />}></Route>
     
    </Routes>
    </BrowserRouter>
  )

  
}

export default App
