import { useState } from 'react'
import './App.css'
import Home from './components/Home'
import Add from './components/Add'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (

    <>
      <Navbar /><br /><br />
      <Routes>
        <Route path='/home' element={<Home />} ></Route>
        <Route path='/add' element={<Add />} ></Route>
      </Routes>

    </>
  )
}

export default App
