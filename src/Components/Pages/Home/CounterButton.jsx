import React, { useState } from 'react'

function CounterButton() {
    const [isOpen,setIsOpen] = useState(false)
    const [count, setCount] = useState(1)
    const addOpen = () => {
      setIsOpen(true)
      
  }
  
 const handleCountPlus = () => {
  setCount (count + 1)
 }  

 const handleCountMinus = () => {
  if (count>1){
    setCount (count - 1)
  } else {
    setIsOpen(false)
  }
  
 }
 return (
  
    <>
  
     
          {isOpen ? (<div  className=  'gap-2 cursor-pointer absolute -bottom-1.5 left-24 w-12 text-white bg-green-600 flex justify-center items-center  h-7 border text-[12px] rounded-md '>
           <button onClick={handleCountMinus} className='font-bold text-[16px]'>-</button> 
            {count} 
           <button onClick={handleCountPlus} className='font-bold text-[16px]'>+</button> 
             
            </div>)
          : (<button onClick={addOpen} className='absolute -bottom-1.5 w-12 h-6 border border-green-200 text-[12px] text-green-600 bg-gray-100 rounded-md -mt-4 ml-24'>ADD</button>)}    
                
                  
  </>
  )
}

export default CounterButton