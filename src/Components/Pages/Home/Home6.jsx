// ImageCarousel.js
import React, { useState } from 'react'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CounterButton from './CounterButton';


 

const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="arrow next" onClick={onClick}>
      ➡
    </div>
  );
};

const PrevArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="arrow prev" onClick={onClick}>
      ⬅
    </div>
  );
};

const ImageCarousel = () => {

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 5,
    autoplay: true,
    autoplaySpeed: 3000,
    nextArrow: <NextArrow />, // Custom Next button
    prevArrow: <PrevArrow />, // Custom Previous button
  };

 
  

  return (
    <div className="carousel-container "style={{ width: '90%',  marginLeft: '85px',marginTop:'15px', border: '1px gray-200'}}>
      <Slider {...settings}>
      <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='amulGold.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Amul Gold Full Cream Fresh Milk</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>500 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;33</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>
    
  
          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='amulMasti.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Amul Masti Curd</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>200 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;23</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='amulButter.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Amul Salted Butter</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>100 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;60</h3>
          <CounterButton/>
          </div>
          </div>
          </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='bread.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Top N Town White Bread</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>300 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;30</h3>

          <CounterButton/>
          </div>
          </div>
          </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100  rounded-lg shadow-lg ' >
            <img src='eggs.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Yolkers Classic White Eggs (6 pieces)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-3'>6 pieces</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 '>&#8377;54</h3>
          <CounterButton/>
          </div>
          </div>
          </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100  rounded-lg shadow-lg ' >
            <img src='sanchiMilk.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Sanchi Standard Fresh Milk (Shakti)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-3'>500 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 '>&#8377;29</h3>
          <CounterButton/>
          </div>
          </div>
          </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='sanchiCurd.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Sanchi Plain Curd</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>400 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;32</h3>
          <CounterButton/>
          </div>
          </div>
          </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='AmulTaaza.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Amul Taaza Toned Milk</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>200 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;27</h3>
          <CounterButton/>
          </div>
          </div>
          </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='Amulcheese.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Amul Cheese Slices</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>100 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;85</h3>
          <CounterButton/>
          </div>
          </div>
          </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg  ' >
            <img src='whiteaggs.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Yolkers Classic White Eggs</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-3'>30 pieces</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'></h3>
          <CounterButton/>
          </div>
          </div>
          </div>

      

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='amulcup.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Amul Cheese Cubes</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>200 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>$60</h3>
          <CounterButton/>
          </div>
          </div>
          </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='brownBread.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Top N Town Brown Bread  </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-2'>300 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>$40</h3>
          <CounterButton/>
          </div>
          </div>
          </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='amulGold.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>12 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Amul Gold Milk</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 l</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>$60</h3>
          <CounterButton/>
          </div>
          </div>
          </div>

  
          
      </Slider>
    </div>
  );
};

export default ImageCarousel;