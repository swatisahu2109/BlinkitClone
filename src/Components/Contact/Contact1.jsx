import React from 'react'

function Contact1() {
  return (
    <>
     <div className='w-[100%] h-[82vh] relative'>
    <img src='group.webp' alt='' className='w-full h-full'></img>
    </div> 
    <div className='flex '>
        <h1 className='absolute top-24 left-52 w-[25%] leading-9 text-[33px] font-semibold'>We would ❤️️ to hear from you</h1>
        
{/* Form */}

<div className="flex justify-center items-center  w-[31%]  absolute top-16 right-36 px-1 ">
        <form  className="flex space-y-3 flex-col justify-center items-center shadow-xl bg-white px-6 py-8 w-[100%] rounded-lg">

          <div className="w-full gap-2 flex flex-col justify-start items-start">

           <select className="pl-1 w-full h-9 bg-[#f2f2f2]  rounded-md outline-none focus:border border-blue-400 text-[12px] text-gray-400">
            <option>How can we help you ?</option>
            <option>I need assistance with refund/</option>
            <option >I need assistance with my Blinkit order / payment / overcharge / promo code</option>
            <option>i need assistance with my Blinkit account </option>
            <option>I am unable to place an order</option>
            <option>I am interested in partnering with Blinkit</option>
            <option >I have feedback and suggestions</option>
            <option>I need assistance with invoice</option>
           </select>
          </div>

          <div className="w-full gap-2 flex flex-col justify-start items-start">

            <input
              className="pl-2 w-full h-9  bg-[#f2f2f2] focus:border border-gray-700 rounded-md outline-none text-[12px]"
              type="email" placeholder='email*'
            />
          </div>

          <div className="w-full gap-2 flex flex-col justify-start items-start">

            <input
              className="pl-2 w-full h-9 bg-[#f2f2f2] focus:border border-gray-700 rounded-md outline-none text-[12px]"
              type="text" placeholder='phone*'
            />
          </div>
            
          <div className="w-full gap-2 flex flex-col justify-start items-start">
            <label className='text-[13px] -mt-3'>10 character(s) remaining</label>
            <textarea name='' cols={40} rows={5} placeholder='Enter the details' className= ' rounded-md bg-[#f2f2f2] text-[12px] px-2 w-full py-2 focus:border border-blue-400 outline-none'></textarea>

          </div>
          <button className="bg-black rounded-sm text-white w-full h-10">submit</button>
        </form>
      </div>

    </div>
    </>
  )
}

export default Contact1
