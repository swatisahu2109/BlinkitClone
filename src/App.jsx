import React from 'react'
import Navbar from './Components/Navbar/Navbar'
// import { Route, Routes } from 'react-router-dom'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import HomeMain from './Components/Pages/Home/HomeMain'
import AboutMain from './Components/Pages/About/AboutMain'
import CareersMain from './Components/Pages/Careers/CareersMain'
import PartnerMain from './Components/Pages/Partner/PartnerMain'
import BlogMain from './Components/Pages/Blog/BlogMain'
import Footer from './Components/Footer/Footer'
import Footer1  from './Components/Footer1/Footer1' 
import LeadershipMain from './Components/Leadership/LeadershipMain'
import ValueMain from './Components/Value/ValueMain'
import PressMain from './Components/Press/PressMain'
import SecurityMain from './Components/Security/SecurityMain'
import PrivacyMain from './Components/Privacy/PrivacyMain'
import TermsMain from './Components/Terms/TermsMain'
import FAQsMain from './Components/FAQs/FAQsMain'
import MobileMain from './Components/Mobile/mobileMain'
import ContactMain from './Components/Contact/ContactMain'
import FranchiseMain from './Components/Franchise/FranchiseMain'
import SellerMain from './Components/Seller/SellerMain'
import WarehouseMain from './Components/Warehouse/WarehouseMain'
import DeliverMain from './Components/Deliver/DeliverMain'
import ResourcesMain from './Components/Resources/ResourcesMain'

function App() {
  return (
    <>aqq   
      {/* <Navbar/> */}
      <Routes>
        <Route path='/homemain' element = {<HomeMain/>}></Route>
        <Route path='/aboutmain' element = {<AboutMain/>}></Route>
        <Route path='/careersmain' element = {<CareersMain/>}></Route>
        <Route path='/' element = {<PartnerMain/>}></Route>
        <Route path='/blogmain' element = {<BlogMain/>}></Route>
        <Route path='/leadership' element = {<LeadershipMain/>}></Route>
        <Route path='/value' element = {<ValueMain/>}></Route>
        <Route path='/press' element = {<PressMain/>}></Route>
        <Route path='/security' element = {<SecurityMain/>}></Route>
        <Route path='/privacy' element = {<PrivacyMain/>}></Route>
        <Route path='terms' element = {<TermsMain/>}></Route>
        <Route path='faqs' element = {<FAQsMain/>}></Route>
        <Route path='mobile' element = {<MobileMain/>}></Route>
        <Route path='contact' element = {<ContactMain/>}></Route>
        <Route path='franchise' element = {<FranchiseMain/>}></Route>
        <Route path='seller' element = {<SellerMain/>}></Route>
        <Route path='warehouse' element = {<WarehouseMain/>}></Route>
        <Route path='deliver' element = {<DeliverMain/>}></Route>
        <Route path='resources' element = {<ResourcesMain/>}></Route>
        
      </Routes>
      
      {/* <Footer/> */}
      {/* <Footer1/> */}
      
      
    </>
    
  )
    
}

export default App
