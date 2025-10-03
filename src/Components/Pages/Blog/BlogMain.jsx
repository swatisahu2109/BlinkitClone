import React from 'react'
import Blog1 from './Blog1'
import Footer from '../../Footer/Footer'
import Navbar from '../../Navbar/Navbar'
import Blog2 from './Blog2'
import Blog3 from './Blog3'

function BlogMain() {
  return (
    <>
    <Navbar/>
      <Blog1/>
      <Blog2/>
      <Blog3/>
      <Footer/>
    </>
  )
}

export default BlogMain
