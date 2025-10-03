import React from 'react';

function About3() {
  return (
    <>
      <div className="w-full flex flex-col items-center gap-6 mt-10 relative text-center">
        <div><h2 className="font-semibold tracking-wide text-3xl">From our blog</h2>
            <p className="text-gray-600">Explore our blog to check out what makes us tick at Blinkit</p></div>
        
        </div>

        <div className='w-full flex  h-[70vh] items-center justify-center  gap-5'>
          <div className=' w-[55vh] h-[60vh] mt-2  flex justify-center items-center flex-col '>
          <img src='a1.png' alt='About' className='h-[38vh] w-[100%]'></img>
          <h1 className='text-[20px] font-bold mt-5 w-full'>Data Warehouse Journey With dbt</h1>
          <p className='w-full mt-2 text-justify'>The data team has grown tremendously at Blinkit in the pa</p>
        </div>

        <div className=' w-[55vh] h-[60vh] mt-2  flex justify-center items-center flex-col '>
          <img src='a3.png' alt='About' className='h-[38vh] w-[100%]'></img>
          <h1 className='text-[20px] font-bold mt-5 w-full'>Blinkit at WWDC 24</h1>
          <p className='w-full mt-2 text-justify'>A Dream Come True When I told Tim Cook ab</p>
        </div>

       <div className=' w-[55vh] h-[60vh] mt-2  flex justify-center items-center flex-col '>
          <img src='a2.png' alt='About' className='h-[38vh] w-[100%]'></img>
          <h1 className='text-[20px] font-bold mt-5 w-full'>Introducing Brand Stores</h1>
          <p className='w-full mt-2 text-justify'>A new avenue on Blinkit for brands to showcase their products effectively - tailored to their own unique style and aesthetic </p>
        </div>
        </div>
    </>
  );
}

export default About3;
