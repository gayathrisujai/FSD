import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './components/Dashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
   <Route path='/' element={<Login />}></Route>
   <Route path='/dashboard' element={<Dashboard />}></Route>
    </Routes>
    </>
  )
}

export default App
