import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import './index.css'
import Manager from './components/manager'
import Footer from './components/footer'
function App() {


  return (
    <>
    <Navbar/>
    <div className='bg-blue-100' >
    <Manager/>
    </div>
    <Footer/>

    </>
  )
}

export default App
