import React, { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Franchise1() {
    const [formData, setFormData] = useState({
        name: '',
        phone:'',
        city:'',
        state:'',
        education:'',
      });
    
      const handleInput = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.phone || !formData.city || !formData.state || !formData.education) {
          toast.error('All fields are mandatory!');
        } else {
          console.log("Form Data", formData);
          setFormData({ name: '',  phone: '', city: '', state: '', education:''});
          toast.success('Form Submitted Successfully!');
        }
      };

  return (
    <>
     <div className='h-screen-100% bg-gradient-to-t from-green-600 to-yellow-400 h-[94vh]'>
      <div className="flex justify-start items-start pt-10 ">
        <img src="ww1.webp" alt="" className="relative h-[60vh] left-48 top-4"></img>
        <h1 className="text-white text-[33px] tracking-wide font-bold absolute bottom-28 left-52">Warehouse partner</h1>
        <p className="text-white text-[16px]  absolute bottom-20 left-52">Pick, pack and sort orders placed by our customers</p>
        </div>
        <form className="h-[54%] absolute flex space-y-3 flex-col justify-end items-center shadow-xl bg-white px-5  w-1/3 rounded-sm top-28 right-36 pb-7">
          <h1 className="text-gray-800 text-[20px] font-bold -ml-32 ">Come bring orders to life</h1>
          <p className="text-gray-700 text-[15px] -ml-28 ">Earn more with a job in our warehouse</p>
          <div className="w-full gap-2 grid grid-cols-2 ">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInput}
              placeholder="your full name*"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2 text-[12px] focus:border-blue-600"
            ></input>
             <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleInput}
              placeholder="phone number*"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2 text-[12px]  focus:border-blue-600"
            ></input>
          </div>

          <div className="w-full gap-2 grid grid-cols-2">
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleInput}
              placeholder="city*"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2 text-[12px]  focus:border-blue-600"
            ></input>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleInput}
              placeholder="state*"
              className="pl-4 w-full bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2 text-[12px]  focus:border-blue-600"
            ></input>
          </div>

         <div className="w-[100%] ">
          <select onChange={handleInput} value={formData.education} name="education" className="w-full h-9 pl-4 text-gray-400 bg-[#f2f2f2] border border-[#f2f2ff2] rounded-md outline-none py-2 text-[12px]  focus:border-blue-600">
            <option>highest education*</option>
            <option>10th</option>
            <option>12th</option>
            <option>Gradute</option>

          </select>
         </div>

         
          <button
              onClick={handleSubmit}
              className="bg-black text-white rounded-lg px-10 py-3 text-[14px] font-bold w-1/2 "
            >
              register
            </button>
        </form>
      </div>
    
      <ToastContainer/>

    </>
  );
}

export default Franchise1;
