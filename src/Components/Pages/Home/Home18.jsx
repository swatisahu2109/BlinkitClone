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
            <img src='cd1.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Chupa Chups Sour Bites Mixed Fruit Candy</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>61.6 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;35</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd2.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Happydent Wave Sugarfree Mint Chewin...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>28.9</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;48</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd3.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Sunfeast Fantastik Mini Treats (Homepack)...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>125.4 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;55</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd4.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Parle Melody Chocolaty Candy</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>391 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;100</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd5.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Orbit Spearmint Flavour Sugar Free Chewing...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>22 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;50</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd6.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Chupa Chups Assorted Flavour Sour Crawlers...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>93 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;47</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd7.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Pulse Golmol Imli Candy</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>175 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;51</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd8.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Chupa Chups Strawberry And...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>80 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;48</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd9.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Alpenliebe Grande with Choco Delight Toffee...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>120 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;47</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd10.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Alpenliebe Juzt Jelly - Strawberry Flavour...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>148 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;48</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd11.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Pulse Kachcha Aam/ Mango candy...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>190 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;53</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>
    

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd12.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Happydent Sugar Free Wave Fruit Flavour...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>28.9 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;48</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd13.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Fruittella Strawberry Flavour Chewy Toffee</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>45 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;34</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd14.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Alpenlieb Pop Assorted Flavours...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>8*8 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;48</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='cd15.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Orbit Spearmint Flavour Sugar Free Chewing...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>22 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;50</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>
          
    </Slider>
    </div>
  )
  }

export default ImageCarousel;

