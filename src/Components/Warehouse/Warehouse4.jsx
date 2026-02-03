import React from 'react'

function WareHouse4() {
  const wares = [
    {id:1, imgUrl:'ww3.webp', title:'₹25,000 salary'},
    {id:2, imgUrl:'ww4.webp', title:'9 hour shift'},
    {id:3, imgUrl:'ww5.webp', title:'Transportation'},
    {id:4, imgUrl:'ww6.webp', title:'Medical insurance'},

  ]
  return (
    <div className='w-[62%] h-full grid grid-cols-1 sm:grid-cols-2 mt-10  gap-3 -ml-24'>
       
       {wares.map((ware) => (
        <div key={ware.id} className=' w-full h-32 flex flex-col justify-center items-center rounded-lg border shadow-xl'>
        
            <img src={ware.imgUrl} alt='' className=' w-10 m-auto mt-8'></img>
        
            <h1 className='text-[15px] font-bold pb-5'>{ware.title} </h1>
            
            </div>
            
       ))}

       </div>
  )
}

export default WareHouse4
