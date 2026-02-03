import React from 'react'
import Navbar from '../Navbar/Navbar'
import Seller1 from './Seller1'
import Seller2 from './Seller2'
import Seller3 from './Seller3'
import Partner7 from '../Pages/Partner/Partner7'
import Footer from '../Footer/Footer'


function SellerMain() {
  return (
    <>
      
      <Navbar/>
      <Seller1/>
      <Seller2/>
      <Seller3/>
      <div className='bg-gray-50 mt-32'>
      <Partner7/>
      <Footer/>

      </div>
    </>
  )
}

export default SellerMain
