import React from 'react'

function Deliver3() {
  const delivers = [
    {id:1, imgUrl:'dd2.webp', title:'Monthly earnings', pera:'Earn upto ₹50,000 with incentives and other benefits'},
    {id:2, imgUrl:'dd3.webp', title:'Weekly payout', pera:'Payment made every 7 days'},
    {id:3, imgUrl:'dd4.webp', title:'Flexible schedule', pera:'Be your own boss; choose your work hours (4, 8 or 10 hours)'},
    {id:4, imgUrl:'dd5.webp', title:'Insurance coverage', pera:'Deliver safe with our accidental and medical insurance'},

  ]
  return (
    <>
       <div className='w-[65%] h-64 flex justify-center items-center m-auto mt-8 gap-3'>
       
       {delivers.map((deliver) => (
        <div key={deliver.id} className=' w-full h-full flex flex-col  rounded-lg border shadow-lg'>
        
            <img src={deliver.imgUrl} alt='' className=' w-20 ml-14 mt-8'></img>
        
            <h1 className='text-[15px] font-bold text-center mt-6'>{deliver.title} </h1>

            <p className='text-center text-[14px] px-5 mt-4'>{deliver.pera}</p>
            
            </div>
            
       ))}

       </div>
    </>
  )
}

export default Deliver3
