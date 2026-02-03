// import React from 'react';
// import { FiSearch } from "react-icons/fi";
// import { HiOutlineShoppingCart } from "react-icons/hi";
// import { FaRupeeSign } from "react-icons/fa";

// function Home2() {
//   return (
    
//       <div className='w-full bg-white'>

//       <div className='flex w-full py-5 px-5'>
//         <div className='flex  justify-center items-center '>
//           <img src="blinkit_logo.webp" alt="Logo" className='w-30' />
//         </div>
//         <div className='flex'>
//           <div >
//             <div className='relative left-20'>
//               <h1 className='text-xl font-bold'>Delivery in 9 minutes</h1>
//               <h2>Lalghati, Bhopal Madhya Pradesh</h2>
//             </div>
//             </div>
//              <div className='flex justify-center items-center relative left-40'>
//           <input type="text" className='outline-none border px-3 w-[400px] p-2 rounded-md bg-gray-100'/>
//           <FiSearch className='absolute left-4'/>
//           </div>
//         </div> 
//           <div className='absolute right-80'>
//               <div className='text-xl'>Login</div>
//           </div> 
//           <div className='absolute right-40 bg-green-600 flex justify-between h-14 rounded-2xl '>
//             <button className=' w-[100px]  '>
//             <HiOutlineShoppingCart className='text-xl ml-4 mb-2 text-white'/>
//               </button>
//             <h1 className=' text-white absolute ml-10 mt-1.5 '>1 items</h1>
//               <FaRupeeSign className=' text-white absolute mt-7 ml-10'/> <br/>
//             <h2 className='text-white  absolute ml-14 mt-6'>34</h2>
          
            
//           </div>
//       </div>
      
//     </div> 
    
//   );
// }

// export default Home2;



import React, { useState } from 'react'
import { IoMdArrowDropdown } from "react-icons/io";
import { IoSearch } from "react-icons/io5";
import { PiTrolleySuitcase } from "react-icons/pi";
import { IoIosArrowRoundBack } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";

function Home2() {
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [isModelOpen2, setIsModelOpen2] = useState(false);
  const [isOpen, setIsOpen] = useState(false)
  const [isChange, setIsChange] = useState(false)

  const handleModelOpen = () => {
    setIsModelOpen(true)
  }

  const handleModelClose = () => {
    setIsModelOpen(false)
  }

  const handleModelOpen2 = () => {
    setIsModelOpen2(true)
  }

  const handleModelClose2 = () => {
    setIsModelOpen2(false)
  }
  const cartOpen = () => {
    setIsOpen(true)
  }
  const cartClose = () => {
    setIsOpen(false)
  }
   const HandleSearchChange = () => {
    setIsChange (true)
   }
   const HandleMainOpen = () => {
    setIsChange(false)
   } 

  return (
    <>
  
      <div className='w-[100%] h-20   flex justify-center fixed top-0 left-0 right-0  z-[1000] bg-white cursor-pointer border-b border-gray-100 shadow-sm'>
        <div className='w-[9%] h-12 border-2 border-white pl-2'>
        <img src='blinkit_logo.webp' alt='' className='pt-5'></img>
        </div>

        {/* <div className='w-[17%] h-16 border-2 border-white pt-4 '> */}
          <button
          onClick={handleModelOpen}
           className='w-[17%] h-16 border-2 border-white pt-4 '>
          <h1 className='text-[15px] font-bold text-center'>Delivery in 12 minutes</h1>
          <p className='text-[11px] font-sans text-center'>Lalghati,Bhopal,Madhya Prade..</p>
          <span className='flex justify-end -mt-4 text-xl'><IoMdArrowDropdown /></span>
          </button>
         
        {/* </div> */}

        {/* Change Location */}

        <div className={` ${isModelOpen ? 'flex' : 'hidden'}  w-full h-[100vh] flex  bg-black inset-0 bg-opacity-60 fixed `}>
          <div className='flex absolute bg-slate-50 w-[35%] h-[17vh] top-16 left-16  shadow-2xl  border border-slate-300 '>
            <h1 className='relative top-5 left-5 text-[12px] font-semibold'>Change location</h1>
          </div>
          <div className=''>
            <button className='bg-green-700 text-[11px] w-[110px] h-[25px] top-28 left-20 absolute py-4 flex justify-center items-center text-white rounded-md'>Detect my location</button>
            <h1 className='w-7 h-7  border-gray-300 text-[10px] text-gray-300 rounded-full flex justify-center items-center absolute top-28 left-52'>-OR-</h1>
            <input type='text' placeholder='search delivery location' required className=' absolute top-28 left-64 text-gray-400 w-[170px] h-[25px] text-[12px] px-2 py-4 rounded-lg border border-solid border-gray-300 shadow-lg'></input>
            <button onClick={handleModelClose} className='absolute top-20 left-[465px] text-[11px] text-gray-600'>{<RxCross2 />}</button>
          </div>
        </div>

        
        
      
      {/* Search button */}

      
      {isChange ? (<div className='justify-center items-center  w-full inset-0  h-[100vh] flex  bg-gray-100  bg-opacity-100 fixed'> 
        <div className='flex justify-between items-center fixed top-0 left-0 right-0 w-[100%] h-20 bg-white border-b border-gray-200 shadow-sm' >
          <div className='w-[11%] h-20 '>
          <img src='blinkit.png' alt='' className='mt-3' onClick={HandleMainOpen}></img>
          </div>
          <div className='w-[72%] h-9 flex items-center border border-gray-200 rounded-md shadow-lg ml-4'>
          <IoSearch className='text-xl pl-1 w-10 '/>
          <input type='text' placeholder='Search for atta dal and more' className='w-full h-full rounded-md pl-2 text-[12px] outline-none'></input>
          </div>
          <div className='flex justify-center items-center w-[12%] '>
            <button onClick={cartOpen} className='bg-green-600 w-[60%] h-10 rounded-lg '>
              <PiTrolleySuitcase className='text-white text-3xl font-bold pl-1 hover:-rotate-12'/>
              <div className='text-white text-[12px] font-bold -mt-6 ml-6'>My Cart</div>
            </button>
          </div>
         </div>
         </div>)
         : (<div className='w-[48%] h-10  mt-5 flex  border border-gray-200  bg-gray-50 rounded-xl ml-8 ' onClick={HandleSearchChange}>
          <IoSearch className='mt-2 text-xl pl-1 '/>
            <input type='text' name='' placeholder='Search "paneer"' className='w-full h-full pl-2 text-xs rounded-xl  bg-gray-50 border-none outline-none'></input>      
            </div>)}
        


        <div className=' flex justify-center items-center'>
          <button  className='text-gray-700  ml-8' onClick={handleModelOpen2} >Login</button>
        </div>

          {/*  Pop-Model*/}

           
        <div className={` ${ isModelOpen2 ? 'flex' : 'hidden'}  w-full h-full flex  bg-black inset-0 bg-opacity-60 fixed  `}>
        <div className='bg-white  justify-center items-center shadow-lg  max-w-0[80%] rounded-2xl px-10 py-3  absolute top-[150px] left-96 w-[37%]'>
            <img src='app1.svg' alt='' className='m-auto w-[12%]'></img>
            <h1 className='text-xl font-bold text-center tracking-wide mt-2 -ml-1'>India's last minute app</h1>
            <p className='text-[14px] text-center'>Log in or Sign up</p>
            <form className='flex justify-center items-center flex-col p-2 w-[120%] space-y-4'>
            <input type='text' placeholder='+91 Enter mobile number'className='mt-2 -ml-20 px-2 border-2 border-gray-500 py-2.5 text-black text-[12px] rounded-xl w-[54%]'></input>
            <button className='bg-gray-500 text-white py-2.5 rounded-lg w-[54%] text-[13px] -ml-20'>Continue</button>
            <p className='text-[10.5px] text-gray-400 -ml-16 mt-8'>By continuing, you agree to our Terms of service & Privacy policy</p>
            </form>
      <button onClick={handleModelClose2} className='absolute top-4 left-5 text-xl'><IoIosArrowRoundBack />
            </button>
          </div>
        </div>
       


      <div className='flex  justify-center items-center w-[12%] cursor-pointer '>
        <button onClick={cartOpen} className='bg-green-600 w-[100%] h-10 mt-1  rounded-lg ml-14'>
        <PiTrolleySuitcase  className='text-white text-3xl font-bold  pl-1 hover:-rotate-12'/>
        <p className='text-[12px] font-bold -mt-6 pl-3 ml-3 text-white  '>My Cart</p>
       
        </button>
      </div>
      
      {/* MyCart */}

{isOpen ? ( <div className='w-full h-full flex  bg-black inset-0 bg-opacity-70 fixed  '>
  <div className=' fixed top-0 right-0 h-[100vh] w-[25%]  bg-slate-200 '>
        <div className='flex justify-between bg-white w-full h-12 py-3 px-3'>My Cart
      <RxCross2 onClick={cartClose} className='font-bold '/>
      </div>
      </div>
      </div>)
    : (<p className='text-[12px] font-bold -mt-6 pl-3 ml-3 text-white '>My Cart</p>)
      
    }
     


     </div>
      <hr className='text-gray-400 mt-20'></hr>
    </>
  )
}

export default Home2
