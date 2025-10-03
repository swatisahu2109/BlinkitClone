import React from 'react'

function Partner6() {
  return (
    <>
      <div className='w-full flex flex-row h-[90vh] items-center justify-center text-white border-2 border-blue-600 gap-10'>
        <div className='w-[100%]  h-full bg-[url(bg_img.webp)] bg-center flex '>
            
            <div className=' w-full h-[91.5vh] mt-2  flex justify-center items-center flex-col bg-transparent' >
            <h1 className='  font-bold text-5xl w-[45vw] text-black'>Got a cool brand and want to list it on Blinkit?</h1>
            <p className=' text-2xl text-black w-[46vw] text-justify'>Write to us at sellwithus@blinkit.com — you can also drop us an email at info@blinkit.com to know more about us.

            </p>
            
            </div>
            <div className=' w-full h-[100vh] mt-2 flex justify-center items-center flex-col  '>
              
                <form className='bg-white shadow-2xl flex flex-col w-[70%] gap-3 p-6'>
                    <label className='flex flex-col text-black bg-gray-100 rounded-[3px] h-10 gap-2'>name*</label>
                    
                    <label className='flex flex-col text-black bg-gray-100 rounded-[3px] h-10 gap-2'>phone number*</label>
                    
                    <label className='flex flex-col text-black bg-gray-100 rounded-[3px] h-10 gap-2'>email id*</label>
                    
                    <label className='flex flex-col text-black bg-gray-100 rounded-[3px] h-10 gap-2'>city*</label>
                    
                    <label className='flex flex-col text-black bg-gray-100 rounded-[3px] h-10 gap-2'>state*</label>
                    
                    <button type="submit" className='bg-black mt-3 cursor-pointer px-3 py-1.5 text-white pl-2 w-1/3 rounded-[3px]'>
                        contact me
                    </button>

                    {/* <button type="submit" className= 'bg-white border-1 border-gray-100 cursor-pointer rounded-[2px] w-1/3'></button> */}
                </form>
              
            </div>
        </div>
        
      </div>
    </>
  )
}

export default Partner6
