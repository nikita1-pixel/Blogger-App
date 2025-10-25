import { BrowserRouter, Route, Routes } from 'react-router-dom' 
// import { useState } from 'react'
import './App.css'
import Layout from './pages/Layout'
import  Home from './pages/Home'

function App() {
  // const [count, setCount] = useState(0)
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route path='/' element={<Home/>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
