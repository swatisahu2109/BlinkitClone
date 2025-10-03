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
            <img src='C1.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Bisleri Packaged Water</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>5 ltr</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;75</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='c2.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Coca-Cola Diet Coke Soft Drink</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>300 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;40</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C3.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Thums Up Soft Drink (750 ml)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>750 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;45</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C4.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Bisleri Packaged Water (1L)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>1 ltr</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;20</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C5.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Coca-Cola Zero Sugar Soft Drink</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>750 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;43</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C6.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Frooti Mango Drink</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>125 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;10</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C7.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Sprite Lime Flavored Soft Drink 750 ml</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>750 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;45</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    
    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C8.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Amul Masti Spiced Salted Buttermilk</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>200 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;15</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C9.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Coca-Cola Soft Drink (750 ml)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>750 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;45</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C10.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Bisleri Packaged Water (250 ml) - Pack of 24</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>24*250ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;145</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C11.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Kinley Strong Soda Water</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>750 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;20</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C12.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Sanchi plain Salted Buttermilk</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>500 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;16</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C13.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Amul Unsalted Buttermilk</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>440 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;15</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C14.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Party Ice Cubes</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>1 kg</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;70</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='C15.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Red Bull Energy Drink (250 ml)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>250 ml</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;125</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>





          
    </Slider>
    </div>
  )
  }

export default ImageCarousel;

