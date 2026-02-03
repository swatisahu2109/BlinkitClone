import React from 'react'

function Seller3() {
    const users = [
        {id:1, 
        imgUrl:"sl5.png",
        heading1:"Reach your customers in minutes",
        pera1:"List your products on India's fastest-growing retail channel and grow with us",
    },
        {id:2, 
        imgUrl:"sl4.png",
        heading1:"Exponential growth opportunity",
        pera1:"We deliver your products within minutes through our dense network of 450+ dark stores",
    },
        {id:3, 
        imgUrl:"sl7.png",
        heading1:"Expand your reach",
        pera1:"Your products can now reach millions of customers in 25+ major cities",
    },
        {id:4, 
        imgUrl:"sl6.png",
        heading1:"It’s simple and easy",
        pera1:"Onboard your products in minutes and manage your business effortlessly",
    },
    
]
  return (
    <div className='w-[75%] h-[100vh] m-auto grid grid-cols-1 sm:grid-cols-2 mt-5 gap-y-8 '>
       
    {users.map((user) => (
     <div key={user.id} className='  border-2 border-green-50 w-[90%] h-[98%] ml-8 bg-green-50 rounded-lg flex flex-col items-start px-5 py-10'>
       
         <img src={user.imgUrl} alt='' className=' w-[22%] '></img>
        
         <h1 className=' font-semibold text-[26px] leading-snug mt-4 ml-2'>{user.heading1} </h1>
         <p className='text-[17px] ml-2 mt-4'>{user.pera1}</p>
         
         </div>
         
    ))}

    </div>

)
}
  

export default Seller3
