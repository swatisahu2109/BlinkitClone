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
            <img src='rollingPapper.avif' alt='' className='w-[65%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Ultimate Rolling Papper with Filter Tips &... </h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-4'>1 pack (32 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-2'>$90</h3>
          <CounterButton/>
               
            </div>
        </div>
    </div>


          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='BrownRooling.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Brown Rolling Paper Cones - Stash Pro</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>6 pieces</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>$90</h3>
          <CounterButton/>
          
            </div>
          </div>
          </div>

          <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='BrownRipper.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Brown Ripper Rolling Paper 32 Leaves + 32...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 pack (64 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>$120</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>


        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='PoPN.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>PoP N Puff Rolling Paper (Assorted) by...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>4 packs</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>$80</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>

        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='UltimateRolling.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Ultimate Rolling Paper with Filter Tips &...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 pack (32 Leaves + 32...)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>$80</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>


        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='DollerPre.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Doller Pre-rolled Rolling Paper by Bongchie</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>3 packs</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>$60</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>


        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='BrownRooling.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Brown Rolling Paper (King Size)</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 Unit (32 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;50</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>


        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='BRPP.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Brown Rolling Paper + Roach with Crushing</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 pack</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;222</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>

        
        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='wideTips.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Perforated Wide Tips Roach - Raw</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 pack (50 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;50</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>

        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='PerfectCones.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Perfect Ultra Thin Pre Rolled Cones by...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 pack (6 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;90</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>

        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='wRPC.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>White Rolling Paper Cones - Stash Pro</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>6 pieces</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;90</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>


        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='SuperSlim.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Super Slim Brown Rolling Paper by Stash...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 pack (32 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;55</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>

        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='GunMetal.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Gun Metal 3 Layer Crusher with Cleaning...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 piece</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;750</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>


        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='ChandanMitha.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'></h3>Chandan Calcutta Mitha Pan Mouth Freshener
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>90 g</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;188</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>


        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='PRCB.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Perfect Rolled Cones (Natural) - Bongchie</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>3 pack </p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;45</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>


        <div className='pl-3'>
          <div className=' h-[240px] border-2 border-solid border-gray-100 rounded-lg shadow-lg ' >
            <img src='PerfectCones.avif' alt='' className='w-[75%] m-auto' />
          <h2 className='  text-black text-[9px] font-semibold ml-3 bg-gray-50 w-[28%]'>9 MINS</h2>
          <h3 className='text-[12px]  text-black ml-3 mt-1 font-semibold'>Perfect Ultra Thin Pre Rolled Cones by...</h3>
          <p className='text-gray-400 text-[11px] ml-3 mt-6'>1 pack (6 pieces)</p>
          <div className='flex justify-between relative'>
          <h3 className='text-[11px] font-semibold ml-3 mt-4'>&#8377;90</h3>
          <CounterButton/>
          
            </div>
          </div>
        </div>









    </Slider>
    </div>
  )
  }

export default ImageCarousel;
