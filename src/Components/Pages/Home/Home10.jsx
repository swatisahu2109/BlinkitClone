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
            <img src='SM1.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Protein Chef Baked Coated Peanuts (Masa...) </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>50 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;69</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='SM2.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Moi Soi Brown Rice Paper </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>100 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;229</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='SM3.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Beanly Dark Chocklate Spread with Breadsticks </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>52 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;99</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='SM4.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Protein Chef Baked Bikaneri Bhujia Sev... </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>80 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;98</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='SM5.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Kab's Jackpot Fire Balls Snack</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>60 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;65</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='SM6.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Orion Korean Kimchi K Snack Onion Rings </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>70 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;48</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>


          


    </Slider>
    </div>
  )
  }

export default ImageCarousel;

