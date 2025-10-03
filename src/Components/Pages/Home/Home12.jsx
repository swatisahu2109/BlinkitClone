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
            <img src='H1.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Coconut Hookah Coal Cubes by Stash Pro</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>18 pieces</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;140</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='H2.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Premium Silver Hookah Foil by Rhythm Imports </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 pack (30 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;100</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='H3.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Premium Magic Coal By Stash Pro </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 pack (10 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;80</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='H4.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Flat Coconut Hookah Coal Cubes by Stash... </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>30 pieces</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;140</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='H5.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Hookah Premium Plastic Filters by Rhythm... </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 pack (20 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;150</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='H6.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Iron Hookah Tong by Smokey Lust </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 unit</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;100</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='H7.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Organic Mud Hookah Chillum by Smokey Lust </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 unit</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;75</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='H8.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Metal Coal Hookah Cloud by Smokey Lust </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 unit</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;350</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='H9.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Premium Hookah Pipe by Smokey Lust </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 unit</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;325</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='H10.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Silicon Hookah Chillum (Colour may Vary)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 unit</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;400</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>

          
          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='H11.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Ceramic Hookah Chillum by Smokey Lust </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 unit</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;200</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>

    </Slider>
    </div>
  )
  }

export default ImageCarousel;

