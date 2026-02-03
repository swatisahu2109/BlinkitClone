import React from 'react'
import Navbar from '../Navbar/Navbar'
import Resources1 from './Resources1'
import Resources2 from './Resources2'
import Resources3 from './Resources3'
import Partner7 from '../Pages/Partner/Partner7'
import Footer from '../Footer/Footer'



function ResourcesMain() {
  return (
    <>
      <div>
          <Navbar/>
          <Resources1/>
          <Resources2/>
          <Resources3/>
      </div>
      <Partner7/>
      <Footer/>

    </>
  )
}

export default ResourcesMain
