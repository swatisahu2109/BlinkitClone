import React from 'react'
import Navbar from '../Navbar/Navbar'
import FAQs2 from './FAQs2'
import FAQAccordion from './FAQs1'
import Partner7 from '../Pages/Partner/Partner7'
import Footer from '../Footer/Footer'


function FAQsMain() {
  return (
    <>

      {/* <FAQs1/> */}
      <Navbar/>
      <div className='bg-gray-50 py-24'></div>
      
      <FAQs2/>
      <FAQAccordion/>
      <Partner7/>
      <Footer/>
    </>
  )
}

export default FAQsMain
 
 