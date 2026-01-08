import React from 'react'

import Home from '../src/pages/Home'
import Agance from './pages/Agance'
import { Route,Routes,Link } from 'react-router'
import Projects from './pages/Projects'
import Navbar from './components/Navigation/Navbar'
import FullNavbar from './components/Navigation/FullNavbar'


const App = () => {


  return (
  
    <div className='  '>
      <FullNavbar/>
      <Navbar/>
      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/agance' element={<Agance/>}/>
        <Route path='/projects' element={<Projects/>}/>
      </Routes>
    </div>
 
  )
}

export default App
