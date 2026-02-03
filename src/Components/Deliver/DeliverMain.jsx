import React from 'react'
import Navbar from '../Navbar/Navbar'
import Deliver1 from './Deliver1'
import Deliver2 from './Deliver2'
import Deliver3 from './Deliver3'
import Deliver4 from './Deliver4'
import Deliver5 from './Deliver5'
import Deliver6 from './Deliver6'
import Deliver7 from './Deliver7'
import Partner7 from '../Pages/Partner/Partner7'
import Footer from '../Footer/Footer'

function DeliverMain() {
  return (
    <>
      <Navbar/>
      <div className='bg-gray-50 shadow-md'>
        <Deliver1/>
        <Deliver2/>
        <Deliver3/>
        <Deliver4/>
        <Deliver5/>
        <Deliver6/>
        <Deliver7/>
      </div>
      <Partner7/>
      <Footer/>
    </>
      
    
  )
}

export default DeliverMain
