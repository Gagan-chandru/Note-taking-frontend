import React from 'react'
import Navbar from './components/navbar'
import Footer from './components/Footer'
import Createnote from './pages/createnote'
import Home from './pages/home'
import {Route,Routes} from 'react-router-dom'
import './app.css'
function App() {
  return (
    <>
    <Navbar/>
    <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/create' element={<Createnote/>}></Route>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
