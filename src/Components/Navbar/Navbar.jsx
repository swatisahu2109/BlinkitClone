// import React from 'react'
// import { IoIosMenu } from "react-icons/io";
// import { NavLink } from 'react-router-dom';


// function Navbar() {
//   return (
//     <>
//       <div className='w-full  z-40 h-16  flex items-center justify-center px-4 fixed'>
//         <nav className='w-full h-full flex justify-between items-center'>
//           <img src='blinkit_logo.webp' alt='' className='w-32'/>
          
//           <div className='flex items-center w-1/3  gap-10'>
//             <ul className='flex justify-center items-center font-semibold gap-8'>
//             <NavLink to={"/homemain"} > 
//             <li>Home</li>
//             </NavLink>

//             <NavLink to={"/aboutmain"} > 
//              <li>About</li>
//             </NavLink>

//             <NavLink to={"/careersmain"} >
//               <li>Careers</li>
//             </NavLink>

//             <NavLink to={"/"} >
//               <li>Partner</li>
//             </NavLink>

//             <NavLink to={"/blogmain"}>
//               <li>Blog</li>
//             </NavLink>

//           </ul>
//           <IoIosMenu className='text-3xl '/>
//           </div>
          
//         </nav>
//       </div>
//     </>
//   )
// }

// export default Navbar



import React, {useState} from 'react'
import { NavLink } from 'react-router-dom'
import { IoMenuSharp } from "react-icons/io5";
import { RxCross1 } from "react-icons/rx";
// import { CiInstagram } from "react-icons/ci";
import { FaInstagramSquare } from "react-icons/fa";
import { IoLogoFacebook } from "react-icons/io5";
import { FaLinkedinIn } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
// import HomeFooter1 from '../HomeMain/HomeFooter1';

function Navbar() {
      const [isOpen,  setIsOpen] = useState(false)

      const handleMenuClick = () => {
        setIsOpen(!isOpen)
      }

  return (
    <>
    <div className='  flex justify-between items-center bg-yellow-400 h-10 fixed  top-0 left-0 right-0  z-[1000] '>
    <img src='https://blinkit.com/careers/sites/default/files/blinkit_logo.png' alt='' className='h-4 ml-4'></img>
    <ul className='text-black lg:flex justify-end sm:hidden hidden ml-[58%] gap-7 text-sm font-medium font-serif '>
        <NavLink to='/homemain'
         className={({isActive}) => ( isActive ? 'active-link' : '')}>
        <li>Home</li>
        </NavLink>

        <NavLink to='/aboutmain'
        className={({isActive}) => ( isActive ? 'active-link' : '')}>
          <li>About</li>
        </NavLink>

        <NavLink to='/careersmain'
        className={({isActive}) => ( isActive ? 'active-link' : '')}>
          <li>Careers</li>
        </NavLink>

        <NavLink to='/'
        className={({isActive}) => ( isActive ? 'active-link' : '')}>
          <li>Partner</li>
        </NavLink>

        <NavLink to='/blogmain'
        className={({isActive}) => ( isActive ? 'active-link' : '')}>
          <li className='mr-3'>Blog</li>
        </NavLink>
        </ul> 
        
        {isOpen ? (
        <RxCross1 
        onClick={handleMenuClick}
        className='relative  flex mr-4 text-2xl '/>
          ) : (
            <IoMenuSharp 
            onClick={handleMenuClick}
            className='relative z-[1000] flex mr-4 text-2xl'/>
          )

        }     
        
        
    
    

    </div>

    <div className={` ${isOpen ? 'flex' : 'hidden'} fixed top-0 right-0 h-[100vh] w-[22%] z-[1000] overflow-y-auto`}>
    {isOpen ? (
        <RxCross1 
        onClick={handleMenuClick}
        className='absolute  flex right-3 top-3 text-lg '/>
          ) : (
            <IoMenuSharp 
            onClick={handleMenuClick}
            className='relative  flex mr-4 text-md'/>
          )

        }  
      <nav className='text-black  justify-end items-center h-[800px] w-full bg-gray-50 py-10 px-10 shadow-xl '> 
        <ul className='flex  flex-col text-[12px] font-sans '>
          <NavLink to='/leadership'>
          <li className='hover:underline'>Lead</li>
          </NavLink>
          <NavLink to='/value'>
          <li className='mt-4 hover:underline'>Value</li>
          </NavLink>
          <NavLink to='/press'>
          <li className='mt-4 hover:underline'>Press</li>
          </NavLink>
          <NavLink to='/security'>
          <li className='mt-4 hover:underline'>Security</li>
          </NavLink>
          <NavLink to='/privacy'>
          <li className='mt-4 hover:underline'>Privacy</li>
          </NavLink>
          <NavLink to='/terms'>
          <li className='mt-4 hover:underline'>Terms</li>
          </NavLink>
          <NavLink to='/faqs'>
          <li className='mt-4 hover:underline'>FAQ's</li>
          </NavLink>
          <NavLink to='/mobile'>
          <li className='mt-4 hover:underline'>Mobile</li>
          </NavLink>
          <NavLink to='/contact'>
          <li className='mt-4 hover:underline'>Contact</li>
          </NavLink>
          <NavLink to='/franchise'>
          <li className='mt-4 hover:underline'>Franchise</li>
          </NavLink>
          <NavLink to='/seller'>
          <li className='mt-4 hover:underline'>Seller</li>
          </NavLink>
          <NavLink to='/warehouse'>
          <li className='mt-4 hover:underline'>Warehouse</li>
          </NavLink>
          <NavLink to='/deliver'>
          <li className='mt-4 hover:underline'>Deliver</li>
          </NavLink>
          <NavLink to='/resources'>
          <li className='mt-4 hover:underline'>Resources</li>
          </NavLink>
          <hr className='mt-6'></hr>
          <li className='mt-4'>Follow us</li>

          <div className='flex mt-3 text-2xl font-bold text-gray-500 gap-4'>
          <a href='https://www.instagram.com/'>
          <li className=' '>
          <FaInstagramSquare />
        </li>
        </a>

        <a href='https://www.facebook.com/'>
          <li className=''>
        <IoLogoFacebook />
        </li>
        </a>

        <a href='https://x.com/?lang=en&mx=2'>
        <li className=''>
        <FaTwitter />
        </li>
        </a>

        <a href='https://in.linkedin.com/'>
        <li className=''>
        <FaLinkedinIn />
        </li>
        </a>
        
        </div>
        <hr className='mt-6'></hr>
        </ul>
      <p className='text-[10px] text-justify mt-5 text-gray-400'>By continuing past this page you agree to our Terms, Cookie policy and Privacy policy. All trademarks are properties of their respective owners. © Blink Commerce Private Limited 2016-2024</p>

      </nav>
    </div>
    </>
  )
}



export default Navbar