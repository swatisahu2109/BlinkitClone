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
            <img src='mf1.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Rajnigandha Silver Pearl Silver Coated Elaichi...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>6 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;60</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf2.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Chandan Elaichi Saunf Mouth Freshener</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>100 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;45</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf3.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Pass Pass Minty Mix Mouth Freshener</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>100 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;64</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf4.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Impact Sugar Free Mint Candy (Fresh Mints)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>14 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;150</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf5.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Impact Sugar Free Mint Candy (Strong Mints)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>14 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;150</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf6.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Trident Cinnamon Gum (Sugar Free)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>1 pack (14 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;149</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf7.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Chandan Anardana Punch Mouth Freshener</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>170 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;125</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf8.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Trident Watermelon Twist Gum (Sugar Free)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>1 pack (14 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;149</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf9.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Pass Pass Frutti Mix Mouth Freshener</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>105 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;64</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


   
    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf10.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Chandan Star 5 in 1 Mouth Freshener</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>200 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;173</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf11.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Chandan Jeera Goli Digestive Tablets</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>100 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;48</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf12.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Chandan Mint Saunf Mouth Freshener</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>100 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;48</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>

    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf13.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Trident Original Flavour Gum (Sugar Free)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>1 pack (14 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;149</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf14.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Impact Sugar Free Mint Candy (Ice Mints)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>14 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;150</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


    <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='mf15.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>8 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Impact Sugar Free Mint Candy (Peach)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>14 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>&#8377;150</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>



          
    </Slider>
    </div>
  )
  }

export default ImageCarousel;

