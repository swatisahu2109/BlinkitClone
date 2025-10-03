import React from 'react';
import { FiSearch } from "react-icons/fi";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { FaRupeeSign } from "react-icons/fa";

function Home2() {
  return (
    
      <div className='w-full bg-white'>

      <div className='flex w-full py-5 px-5'>
        <div className='flex  justify-center items-center '>
          <img src="blinkit_logo.webp" alt="Logo" className='w-30' />
        </div>
        <div className='flex'>
          <div >
            <div className='relative left-20'>
              <h1 className='text-xl font-bold'>Delivery in 9 minutes</h1>
              <h2>Lalghati, Bhopal Madhya Pradesh</h2>
            </div>
            </div>
             <div className='flex justify-center items-center relative left-40'>
          <input type="text" className='outline-none border px-3 w-[400px] p-2 rounded-md bg-gray-100'/>
          <FiSearch className='absolute left-4'/>
          </div>
        </div> 
          <div className='absolute right-80'>
              <div className='text-xl'>Login</div>
          </div> 
          <div className='absolute right-40 bg-green-600 flex justify-between h-14 rounded-2xl '>
            <button className=' w-[100px]  '>
            <HiOutlineShoppingCart className='text-xl ml-4 mb-2 text-white'/>
              </button>
            <h1 className=' text-white absolute ml-10 mt-1.5 '>1 items</h1>
              <FaRupeeSign className=' text-white absolute mt-7 ml-10'/> <br/>
            <h2 className='text-white  absolute ml-14 mt-6'>34</h2>
          
            
          </div>
      </div>
      
    </div> 
    
  );
}

export default Home2;
