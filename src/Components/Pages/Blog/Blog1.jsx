import React from 'react';

function Blog1() {
  return (
    <>
      <div className='w-full h-[550px] flex items-center justify-center flex-col bg-gradient-to-t from-green-600 to-yellow-300  gap-10'>
        <img src='blog1.webp' alt='Blog' className='w-[80%] h-1/2 object-cover rounded-lg mt-40' />
        <h1 className=' flex justify-center items-center text-4xl text-white font-bold tracking-wide mt-[-50px] '>lambda</h1>
        <h3 className=' flex justify-center items-center text-xl text-white  mt-[-30px]'>Learn about everything we do at Blinkit</h3>
      </div>
    </>

      
    
  );
}

export default Blog1;
