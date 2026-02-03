import React from 'react'
import Navbar from '../Navbar/Navbar'
import Warehouse1 from './Warehouse1'
import Warehouse2 from './Warehouse2'
import Warehouse3 from './Warehouse3'
import Warehouse4 from './Warehouse4'
import Warehouse5 from './Warehouse5'
import Warehouse6 from './Warehouse6'
import Warehouse7 from './Warehouse7'
import Warehouse8 from './Warehouse8'
import Partner7 from '../Pages/Partner/Partner7'
import Footer from '../Footer/Footer'


function WarehouseMain() {
  return (
    <>
      <Navbar/>
      <div className='bg-gray-50 shadow-md'>
        <Warehouse1/>
        <Warehouse2/>
        <div className='w-[62%] m-auto flex justify-center items-center'>
          <Warehouse3/>
          <Warehouse4/>
        </div>
        <Warehouse5/>
        <Warehouse6/>
        <Warehouse7/>
        <Warehouse8/>
      </div>
      <Partner7/>
      <Footer/>
    </>
  )
}

export default WarehouseMain
