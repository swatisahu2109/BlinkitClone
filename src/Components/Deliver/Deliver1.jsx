import React, { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Deliver1() {
    const [formData, setFormData] = useState({
        name: '',
        phone:'',
        city:'',       
      });
    
      const handleInput = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.phone || !formData.city ) {
          toast.error('All fields are mandatory!');
        } else {
          console.log("Form Data", formData);
          setFormData({ name: '',  phone: '', city: ''});
          toast.success('Form Submitted Successfully!');
        }
      };

  return (
    <>
     <div className='h-screen-100% bg-gradient-to-t from-green-700 to-yellow-400 h-[98vh]'>
      <div className="flex justify-start items-start pt-10 ">
        <img src="dd1.webp" alt="" className="relative h-[60vh] left-52 "></img>
        <h1 className="text-white text-[33px] tracking-wide font-bold absolute bottom-32 left-48">Earn upto ₹ 50,000 with</h1>
        <h1 className="text-white text-[33px] tracking-wide font-bold absolute bottom-[90px] left-48">Blinkit Delivery. JOIN NOW!</h1>
        <p className="text-white text-[16px]  absolute bottom-14 left-48">JOINING BONUS of upto ₹ 4,000 | Upto ₹ 10 lacs medical </p>
        <p className="text-white text-[16px]  absolute bottom-9 left-48">insurance</p>
        </div>
        <form className="h-fit absolute flex flex-col justify-end items-center shadow-xl bg-white px-5  w-96 rounded-lg top-28 right-36 pb-7">
          <h1 className="text-gray-800 text-[20px] font-bold -ml-32 mt-5 ">Become a Blinkit rider</h1>
          <p className="text-gray-700 text-[14px] -ml-10 mt-2">To deliver orders for Blinkit, please fill this form</p>
          <div className="w-full gap-2 grid grid-cols-2 py-5">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInput}
              placeholder="name*"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2.5 text-[12px] focus:border-blue-600"
            ></input>
             <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleInput}
              placeholder="phone*"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2.5 text-[12px]  focus:border-blue-600"
            ></input>
            <p className=" text-[13px] absolute right-10 top-36 -mt-1.5 text-gray-700">10 character(s) remaining</p>
          </div>


         <div className="w-[100%] mt-2">
          <select onChange={handleInput} value={formData.city} name="city" className="w-full py-2.5 pl-4 text-gray-400 bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none  text-[12px]  focus:border-blue-600">
            <option>select the city</option>
            <option>Bhopal</option>
            <option>Indore</option>
            <option>Vidisha</option>
            <option>Ujjain</option>
            <option>Gwalior</option>
            <option>Mumbai</option>
            <option>Kolkatta</option>
            <option>Chennai</option>
            <option>Bhind</option>
            <option>Lucknow</option>
            <option>New Delhi</option>
            <option>Jabalpur</option>
            <option>Neemuch</option>
            <option>Ganj Basoda</option>
            <option>Beena</option>
            <option>Lalitpur</option>
            <option>Jaipur</option>
            <option>Mohali</option>
            <option>Jodhpur</option>
            <option>Sehore</option>
            <option>Rajgarh</option>
 
          </select>
         </div>

         
          <button
              onClick={handleSubmit}
              className="bg-black text-white rounded-sm  py-2.5 text-[13px] font-bold w-40 mt-3 -ml-44"
            >
              join to earn
            </button>

            
             
             <a href="https://play.google.com/store/apps/details?id=app.blinkit.onboarding">  
              <img src="ppp.webp" alt="" className="w-40 p"></img> 
               </a>
               
            
        </form>
      </div>
    
      <ToastContainer/>

    </>
  );
}

export default Deliver1;
