import React from 'react';

function About4() {
  return (
    <>
    <h1 className='w-full text-3xl font-bold mt-10 ml-80'>Our shared philosophy </h1>
    <div className='w-full flex flex-row h-[70vh] items-center justify-center  gap-[10rem]'>
      
      
        <div className=' w-[55vh] h-[60vh] mt-2  flex justify-center items-center flex-col '>
            <img src='career4.webp' alt='' className='h-[38vh] w-[100%]'></img>
            <h1 className='text-2xl font-bold mt-5 w-full'>Mindsets & leverage points</h1>
            <p className='w-full mt-2 text-justify'>We believe that being a leader is a mindset, much more than it is a little. And are codifying the operating principles that leaders at Blinkit follow at all times.</p>
            
            <p className='w-full mt-5'>Learn about how we lead <b>here</b></p>
        </div>
        <div className=' w-[55vh]  h-[60vh] mt-2  flex justify-center items-center flex-col '>
            <img src='career44.webp' alt='' className='h-[38vh] w-[100%] '></img>
            <h1 className='text-2xl font-bold w-full mt-5'>Learning organisation</h1>
            <p className='w-full mt-2 text-justify'>We are a group of people who are constantly learning the skills we need, and continously improving upon ourselves to create the future we desire</p>

            <p className='w-full mt-5'>Learn about how we lead <b>here</b></p>
        </div>
    </div>
      
    </>
  );
}

export default About4;
