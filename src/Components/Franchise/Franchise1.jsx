import React, { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Franchise1() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        phone:'',
        current:'',
        pincode:''
      });
    
      const handleInput = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.phone || !formData.email || !formData.city || !formData.pincode || !formData.current) {
          toast.error('All fields are mandatory!');
        } else {
          console.log("Form Data", formData);
          setFormData({ name: '',  phone: '', email: '', city: '', pincode: '', current:''});
          toast.success('Form Submitted Successfully!');
        }
      };

  return (
    <>
     <div className='h-screen-100% bg-gradient-to-t from-green-600 to-yellow-400 h-[94vh]'>
      <div className="flex justify-start items-start pt-10 ">
        <img src="ff.webp" alt="" className="relative h-[60vh] left-48 top-6"></img>
        <h1 className="text-white text-[33px] font-bold absolute bottom-24 left-52">Blinkit Franchise Program</h1>
        <p className="text-white text-[15px]  absolute bottom-16 left-52">Start your own venture with Blinkit</p>
        </div>
        <form className="h-72 absolute flex space-y-4 flex-col justify-end items-center shadow-xl bg-white px-5  w-1/3 rounded-sm top-36 right-36 pb-7">
          <h1 className="text-gray-800 text-[14px] -ml-40">Please fill this form to get started</h1>
          <div className="w-full gap-2 grid grid-cols-2 ">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInput}
              placeholder="Name*"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2 text-[12px] focus:border-blue-600"
            ></input>
             <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleInput}
              placeholder="Email"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2 text-[12px]  focus:border-blue-600"
            ></input>
          </div>

          <div className="w-full gap-2 grid grid-cols-2">
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleInput}
              placeholder="Phone"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2 text-[12px]  focus:border-blue-600"
            ></input>
            <input
              type="text"
              name="current"
              value={formData.current}
              onChange={handleInput}
              placeholder="Current Occupation"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2 text-[12px]  focus:border-blue-600"
            ></input>
          </div>

         

          <div className="w-full gap-2 grid grid-cols-2">
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInput}
              placeholder="City"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2 text-[12px]  focus:border-blue-600"
            ></input>
             <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleInput}
              placeholder="Pincode"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2 text-[12px]  focus:border-blue-600"
            ></input>
          </div>
          <button
              onClick={handleSubmit}
              className="bg-black text-white rounded-sm px-10 py-3 text-[14px] font-bold w-full"
            >
              continue
            </button>
        </form>
      </div>
    
      <ToastContainer/>

    </>
  );
}

export default Franchise1;
