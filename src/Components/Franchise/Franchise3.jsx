import React from 'react'
import { MdOutlineVerified } from "react-icons/md";

function Franchise3() {
  const boxes = [
    {id:1, 
    imgUrl:'Franchise2.webp',
    title:'Store setup',
    desc1:'Blinkit will setup the store for you', 
    desc2:'Sellers onboarded with Blinkit will place ', 
    desc3:'Sellers onboarded with Blinkit will place',
    },

    {id:2, 
      imgUrl:'Franchise3.png',
      title:'Manpower',
      desc1:'Hire own store staff', 
      desc2:'You can also ask Blinkit to help in hiring', 
      desc3:'Blinkit appoints a store manager at  your store',},

      {id:3, 
        imgUrl:'Franchise4.png',
        title:'Monthly payouts',
        desc1:'Receive monthly payouts as a percentage', 
        desc2:'Sellers onboarded with Blinkit will place ', 
        desc3:'Sellers onboarded with Blinkit ',
        },
  ]
 
    return (
      <>
    <div className='w-[65%] m-auto mt-8'>
      <h1 className='text-[24px] font-bold'>How does the program work?</h1>
    </div>

    <div className='w-[65%] m-auto flex justify-center items-center gap-3  mt-5 '>

    {boxes.map((box) => (
      <div key={boxes.id} className='w-64 border border-gray-100  flex flex-col justify-center items-center py-8 rounded-lg shadow-2xl shadow-slate-300'>
        <img src={box.imgUrl} className='w-20'></img>
        <h1 className='mt-7 font-bold'>{box.title}</h1>
        <div className='w-56 flex flex-row py-4'>
        <MdOutlineVerified className='text-green-500  '/>
        <p className='text-[13px] ml-3'>{box.desc1}</p>
        </div>
        <div className='w-56  flex flex-row py-1'>
        <MdOutlineVerified className='text-green-500  '/>
        <p className='text-[13px] ml-3'>{box.desc2}</p>
        </div>
        <div className='w-56  flex flex-row py-1'>
        <MdOutlineVerified className='text-green-500  '/>
        <p className='text-[13px] ml-3'>{box.desc3}</p>
        </div>
      </div>
    ))}

    </div>
    </>
  )
}

export default Franchise3
