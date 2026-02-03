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
            <img src='ww7.webp' alt='' style={{ width: '100%' }} />
            <p className=' -mt-44 pl-16  w-[70%] text-white text-[14px]'>Working in the Blinkit warehouse is a great opportunity in these times. We take safety precautions seriously, get transportation services and also make a good salary every month</p>
          <h2 className='mt-5 pl-16 text-white'>Durga Bose</h2>
          {/* <h3 className='text-[14px] pl-16 text-white'>Franchise owner</h3> */}
          </div>
          <div className=' h-[300px]'>
            <img src='ww8.webp' alt='' style={{ width: '100%' }} />
            <p className=' -mt-44 pl-16  w-[65%] text-white text-[14px]'>We can choose our shift, get training on safety protocols because of COVID, maintain distance and hygiene and have temperatue checks everyday for the last one year. Also, the money is good</p>
            <h2 className='mt-5 pl-16 text-white'>SK Miraj</h2>
            {/* <h3 className='text-[14px] pl-16 text-white'>Franchise owner</h3>         */}
          </div>
          <div className=' h-[300px]'>
            <img src='ww9.webp' alt='' style={{ width: '100%' }} />
            <p className=' -mt-44 pl-16  w-[70%] text-white text-[14px]'>Ever since I have joined Blinkit, I make good money and I can only see my progress in life. I am happy</p>
            <h2 className='mt-5 pl-16 text-white'>Rohan Dhanuk</h2>
            {/* <h3 className='text-[14px] pl-16 text-white'>delivery partner</h3> */}
          </div>
         
      </Slider>
    </div>
  );
};

export default ImageCarousel;
