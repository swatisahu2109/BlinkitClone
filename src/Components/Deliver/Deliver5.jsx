// ImageCarousel.js
import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import { within } from '@testing-library/react';
 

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
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    nextArrow: <NextArrow />, // Custom Next button
    prevArrow: <PrevArrow />, // Custom Previous button
  };

  return (
    <div className="carousel-container" style={{ width: '800px' ,  margin: '0 auto',marginTop:'20px'}}>
      <Slider {...settings}>
      
          <div className=' h-[300px]' >
            <img src='dd6.webp' alt='' style={{ width: '100%' }} />
            <p className=' -mt-40 pl-20  w-[70%] text-white text-[14px]'>My favourite part of the day is seeing our customers smile while receiving their orders from me</p>
          <h2 className='mt-8 pl-20 text-white'>Alok Yadav</h2>
          {/* <h3 className='text-[14px] pl-16 text-white'>Franchise owner</h3> */}
          </div>
          <div className=' h-[300px]'>
            <img src='dd7.webp' alt='' style={{ width: '100%' }} />
            <p className=' -mt-40 pl-20  w-[65%] text-white text-[14px]'>I've taken up several jobs in my life but of all the places I've worked so far, I am the happiest working at Blinkit</p>
            <h2 className='mt-8 pl-20 text-white'>Hussain Rizvi</h2>
            {/* <h3 className='text-[14px] pl-16 text-white'>Franchise owner</h3>         */}
          </div>
          <div className=' h-[300px]'>
            <img src='dd8.webp' alt='' style={{ width: '100%' }} />
            <p className=' -mt-40 pl-20  w-[70%] text-white text-[14px]'>If you are sincere and a hard worker who understands the importance of time, you will witness a lot of growth at Blinkit</p>
            <h2 className='mt-8 pl-20 text-white'>Manish Singh</h2>
            {/* <h3 className='text-[14px] pl-16 text-white'>delivery partner</h3> */}
          </div>
         
      </Slider>
    </div>
  );
};

export default ImageCarousel;
