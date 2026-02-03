// ImageCarousel.js
import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { within } from '@testing-library/react';
 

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
    <div className="carousel-container" style={{ width: '800px' ,  margin: '0 auto',marginTop:'40px'}}>
      <Slider {...settings}>
      
          <div className=' h-[300px]' >
            <img src='Franchise11.webp' alt='' style={{ width: '100%' }} />
            <p className=' -mt-44 pl-16  w-[70%] text-white text-[15px]'>When lives and livehoods were at threat during the pandemic, Blinkit played a vital role in society. Since then, we've worked together with the primary objective of delivering an improved and real-time experience to customers</p>
          <h2 className='mt-5 pl-16 text-white'>Anil Gangwa</h2>
          <h3 className='text-[14px] pl-16 text-white'>Franchise owner</h3>
          </div>
          <div className=' h-[300px]'>
            <img src='Franchise112.webp' alt='' style={{ width: '100%' }} />
            <p className=' -mt-44 pl-16  w-[65%] text-white text-[15px]'>I still remember the day we started our journey with our first store in Chhatarpur. We eevntually gained more confidence and belief in each ther by adding two more stores in Green Park and Hauz Khas. We hope to keep growing together</p>
            <h2 className='mt-5 pl-16 text-white'>Amit Gupta</h2>
            <h3 className='text-[14px] pl-16 text-white'>Franchise owner</h3>        
          </div>
          <div className=' h-[300px]'>
            <img src='Franchise13.webp' alt='' style={{ width: '100%' }} />
            <p className=' -mt-44 pl-16  w-[70%] text-white text-[15px]'>I am working with a world class team that is singularly committed to making quick commerce big in India. Today I am running three 'dark stores' with Blinkit in Mumbai. My orders have grown from -100 per day to over 3500 orderscper day</p>
            <h2 className='mt-5 pl-16 text-white'>Ajay Ramani</h2>
            {/* <h3 className='text-[14px] pl-16 text-white'>delivery partner</h3> */}
          </div>
         
      </Slider>
    </div>
  );
};

export default ImageCarousel;
