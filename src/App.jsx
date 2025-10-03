import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import HomeMain from './Components/Pages/Home/HomeMain'
import AboutMain from './Components/Pages/About/AboutMain'
import CareersMain from './Components/Pages/Careers/CareersMain'
import PartnerMain from './Components/Pages/Partner/PartnerMain'
import BlogMain from './Components/Pages/Blog/BlogMain'
import Footer from './Components/Footer/Footer'
import Footer1  from './Components/Footer1/Footer1' 

function App() {
  return (
    <>
      {/* <Navbar/> */}
      <Routes>
        <Route path='/homemain' element = {<HomeMain/>}></Route>
        <Route path='/aboutmain' element = {<AboutMain/>}></Route>
        <Route path='/careersmain' element = {<CareersMain/>}></Route>
        <Route path='/' element = {<PartnerMain/>}></Route>
        <Route path='/blogmain' element = {<BlogMain/>}></Route>
      </Routes>
      
      {/* <Footer/> */}
      {/* <Footer1/> */}
      
      
    </>
    
  )
    
}

export default App
