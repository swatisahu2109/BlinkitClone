import React from 'react'

function Partner3() {
  
  let users = [
    {id:1, name: 'Partner store', description: 'Run mini-warehouses(partner stores) for Blinkit', title: 'know more', imgUrl:'p1.webp'},
    {id:2, name: 'Rent your property', description: 'Your property can become our next store!', title: 'know more', imgUrl:'p33.webp'},
    {id:3, name: 'Seller', description: 'List your products on Blinkit and reach your customers in minutes', title: 'know more', imgUrl:'p22.webp'},
    {id:4, name: 'Deliver', description: 'Deliver items from a Blinkit partner store to customers', title: 'know more', imgUrl:'p4.webp'}
];

return (
    <>
     <div className='grid grid-cols-2 p-8 w-[80%]  m-auto gap-6'>
      {users.map((user) =>(
        <div key={user.id} className='bg-gradient-to-t from-green-500 to-yellow-400 w-[100%] h-[210px] rounded-md text-white'>
          <div className='flex items-center'>
          <div className='flex flex-col'><h1 className='text-[27px] font-bold px-3 mt-2'>{user.name}</h1>
          <p className='text-[16px] w-[88%] px-3 font-semibold mt-2'>{user.description}</p>
          <h3 className='text-[18px] font-semibold px-3 mt-7'>{user.title}</h3>

          </div>
            <img src={user.imgUrl} alt="" className='w-[160px] mt-[48px] mr-1'></img>
          </div>
            </div>
      ))}


      </div>
    

    </>
  )
    
  }
  


export default Partner3
