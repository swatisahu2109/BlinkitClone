import React from 'react'

function Mobile1() {
  return (
    <>
     <div className='flex justify-center items-center w-[100%] h-[100vh] -mt-3'>
      <img src='mobile.webp' alt='' className='w-[25%]'></img>
      <div className='flex flex-col w-[26%] -mt-10 ml-16'>
        <h1 className='text-3xl font-semibold'>Get the Blinkit app now</h1>
        <p className='text-[14px] text-gray-600 mt-3'>We will send you a link, open it on your phone to download the app</p>
        <form  className='flex  mb-4 mt-5 '>
            <input type='text'  
            placeholder='Email'
            className='flex-1 px-3 py-1.5 text-[12px] placeholder:text-[#00a400] rounded-sm border outline-none  focus:border border-[#00a400]'></input>
            <button
            type='submit'
            className=' bg-[#00a400] text-white text-[12px]  py-2  rounded-md h-10 w-24 ml-2'>share app link</button>
            </form>

            <div className='flex w-40 mt-3'>
      <ul className='text-xs'>
        <li className='text-[10px] '>Download App from</li>
        <img src='https://blinkit.com/careers/sites/default/files/2021-05/google-play.png' alt='' className='mt-3 w-[70%]'></img>
        <img src='https://blinkit.com/careers/sites/default/files/2021-05/app-store.png' alt='' className='-mt-8 w-[70%] ml-32'></img>
        
      </ul>
     </div>
      </div>
      </div> 
    </>
  )
}

export default Mobile1
