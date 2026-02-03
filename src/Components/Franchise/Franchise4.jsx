import React from 'react'
import { MdOutlineVerified } from "react-icons/md";

function Franchise4() {
  const boxes = [
    {id:1, 
    imgUrl:'Franchise5.png',
    title:'Exceptional earning potential',
    desc1:'Dream big. An annual earning potential of up to 30% on your investment', 

   
    },

    {id:2, 
      imgUrl:'Franchise6.png',
      title:'Performance based rewards',
      desc1:'Designed to significantly reward exceptional performance and business growth', 
    },

      {id:3, 
        imgUrl:'Franchise7.png',
        title:'Expert training and Support',
        desc1:'Comprehensive training with support and real-time insights for enhanced success', 
        },

        
  ]
 
    return (
      <>
    <div className='w-[65%] m-auto mt-8'>
      <h1 className='text-[24px] font-bold'>How will you benefit from the program?</h1>
    </div>

    <div className='w-[65%] m-auto flex justify-center items-center gap-3  mt-5 '>

    {boxes.map((box) => (
      <div key={boxes.id} className='w-64 border border-gray-100  flex flex-col justify-center items-center py-8 rounded-lg shadow-2xl shadow-slate-300'>
        <img src={box.imgUrl} className='w-20'></img>
        <h1 className='mt-9 font-bold'>{box.title}</h1>
        <div className='w-56 flex flex-row py-4'>
        <MdOutlineVerified className='text-green-500 text-3xl -mt-2 '/>
        <p className='text-[13px] ml-3'>{box.desc1}</p>
        </div>
        
      </div>
    ))}

    </div>

   
    </>
  )
}

export default Franchise4

