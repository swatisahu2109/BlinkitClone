import React from 'react'
import { MdOutlineVerified } from "react-icons/md";


function Franchise5() {
    const boxes = [
        {id:1, 
        imgUrl:'Franchise8.png',
        title:'Financial',
        desc1:'Easy refundable deposit with an assured ', 
        desc2:'Dream big. earning up to 30% ', 
        
       
        },
    
        {id:2, 
          imgUrl:'Franchise9.png',
          title:'Entrepreneurial spirit',
          desc1:'Growth mindset',
          desc2:'Ability to manage your own team at the store', 

        },
    
          {id:3, 
            imgUrl:'Franchise10.png',
            title:'Operational excellence',
            desc1:"Adherence to store's service )", 
            desc2:'24 x 7 operational stores (conditional)', 

            },
    
            
      ]
  return (
    <>
      <div className='w-[65%] m-auto mt-8'>
      <h1 className='text-[24px] font-bold'>What do we need from you?</h1>
    </div>

    <div className='w-[65%] m-auto flex justify-center items-center gap-3  mt-5 '>

    {boxes.map((box) => (
      <div key={boxes.id} className='w-64 border border-gray-100  flex flex-col justify-center items-center py-8 rounded-lg shadow-2xl shadow-slate-300'>
        <img src={box.imgUrl} className='w-20'></img>
        <h1 className='mt-9 font-bold'>{box.title}</h1>
        <div className='w-56 flex flex-row py-3'>
        <MdOutlineVerified className='text-green-500 text-xl  '/>
        <p className='text-[13px] ml-3'>{box.desc1}</p>
        </div>

        <div className='w-56 flex flex-row py-3'>
        <MdOutlineVerified className='text-green-500 text-xl '/>
        <p className='text-[13px] ml-3'>{box.desc2}</p>
        </div>
        
      </div>
    ))}

    </div> 
    </>
  )
}

export default Franchise5
