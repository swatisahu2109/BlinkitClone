import React from 'react'
import { IoIosMenu } from "react-icons/io";
import { NavLink } from 'react-router-dom';


function Navbar() {
  return (
    <>
      <div className='w-full  z-40 h-16  flex items-center justify-center px-4 fixed'>
        <nav className='w-full h-full flex justify-between items-center'>
          <img src='blinkit_logo.webp' alt='' className='w-32'/>
          
          <div className='flex items-center w-1/3  gap-10'>
            <ul className='flex justify-center items-center font-semibold gap-8'>
            <NavLink to={"/homemain"} > 
            <li>Home</li>
            </NavLink>

            <NavLink to={"/aboutmain"} > 
             <li>About</li>
            </NavLink>

            <NavLink to={"/careersmain"} >
              <li>Careers</li>
            </NavLink>

            <NavLink to={"/"} >
              <li>Partner</li>
            </NavLink>

            <NavLink to={"/blogmain"}>
              <li>Blog</li>
            </NavLink>

          </ul>
          <IoIosMenu className='text-3xl '/>
          </div>
          
        </nav>
      </div>
    </>
  )
}

export default Navbar
