import React from 'react';
import { FaSquareInstagram } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <>
      <div className='w-full flex justify-center align-center mt-80% gap-20 mt-25 bg-white-600 text-black px-4 '>
        <div><h1 className='font-semibold text-lg text-black gap-5'>Company</h1>
                <ul className='text-gray-600 space-y-3 mt-5 font-semibold'>
                    <li>About</li>
                    <li>Careers</li>
                    <li>Blog</li>
                    <li>Press</li>
                    <li>Lead</li>
                    <li>Values</li>
                </ul>
        
        </div>
        <div><h1 className='font-semibold text-lg text-black'>For Consumers</h1>
                <ul className='space-y-3 text-gray-600 mt-5 font-semibold'>
                    <li>Privacy</li>
                    <li>Terms</li>
                    <li>FAQs</li>
                    <li>Security</li>
                    <li>Mobile</li>
                    <li>Contact</li>
                </ul>
        
        </div>
        <div><h1 className='font-semibold text-lg text-black'>For Partners</h1>
                <ul className='space-y-3 text-gray-600 mt-5 font-semibold'>
                    <li>Franchise</li>
                    <li>Seller</li>
                    <li>Warehouse</li>
                    <li>Deliver</li>
                    <li>Partner</li>
                </ul>
        </div>
        <div><h1 className='font-semibold text-xl text-black'>Follow us</h1>
        <ul className='flex justify-center gap-4 text-2xl mt-5'>
          <li><FaSquareInstagram/></li>
          <li><FaFacebook/></li>
        </ul>

         <ul className='flex justify-center gap-4 text-2xl mt-5'>
          <li><FaTwitter/></li>
          <li><FaLinkedin/></li>
        </ul>
        </div>
        <div><h1 className='font-semibold text-lg text-black'>Download App</h1>
        <img src='t1.webp' alt='' width='50%' className='mt-2'/><br></br>
        <img src='t2.webp' alt='' width='50%'/>

        </div>
      </div>

      <p className='w-[75%] flex text-justify  flex-col gap-10 mt-10 relative top-0 left-40 text-[14px] text-gray-400 p-4'>By continuing past this page you agree to our Terms, Cookie policy and Privacy policy. All trademarks are properties of their respective owners. © Blink Commerce Private Limited 2016-2024
      </p>
    </>
  )
}

export default Footer
