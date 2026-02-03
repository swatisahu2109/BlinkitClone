import React from 'react'
import Navbar from '../Navbar/Navbar'
import Contact1 from './Contact1'
import Partner7 from '../Pages/Partner/Partner7'
import Footer from '../Footer/Footer'

function ContactMain() {
  return (
    <>
      <Navbar/>
      <div className='bg-gray-50 mt-10'>
        <Contact1/>
      </div>
      
      <Partner7/>
      <Footer/>
    </>
  )
}

export default ContactMain
