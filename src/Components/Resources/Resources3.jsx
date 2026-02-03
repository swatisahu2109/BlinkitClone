import React from 'react'

function Resources3() {
    const resources = [
        {id:1, imgUrl:'rs2.webp',title:'Annual Return', pera:'Explore'},
        {id:2, imgUrl:'rs.webp', title:'Notice of GM', pera:'Explore'},
        {id:3, imgUrl:'rs4.webp', title:'Resignation of Directors', pera:'Explore'},

    ]
  return (
    <div className='w-[65%] h-full grid grid-cols-1 sm:grid-cols-2 mt-4 m-auto gap-4 pb-14'>
       
    {resources.map((resource) => (
     <div key={resource.id} className=' w-full h-48 flex  rounded-lg border border-gray-400 bg-gradient-to-t from-green-700 to-yellow-400'>
     
         <img src={resource.imgUrl} alt='' className=' w-1/2 h-36 mt-4 ml-2'></img>

         <div className='flex flex-col justify-center px-2'>
     
         <h1 className='text-[20px] font-bold text-white'>{resource.title} </h1>

         <p className='text-[14px] text-white underline '>{resource.pera}</p>
         </div>
         </div>
         
    ))}

    </div>
  )
}

export default Resources3
