// ImageCarousel.js
import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="arrow next cursor-pointer" onClick={onClick}>
      ➡
    </div>
  );
};

const PrevArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="arrow prev cursor-pointer" onClick={onClick}>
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
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div
      className="carousel-container"
      style={{ width: "80%", margin: "0 auto", marginTop: "20px" }}
    >
      <Slider {...settings}>
        <div>
          <img
            src="https://blinkit.com/careers/sites/default/files/2022-10/career-desktop-testimonial-priya.png"
            alt="Priya"
            style={{ width: "100%", height: "500px", objectFit: "cover" }}
          />
          <p className="-mt-44 pl-16 w-[70%] text-white">
            We list thousands of items on Blinkit and make a good number of
            sales everyday. This partnership with Blinkit has turned out to be a
            life saver during these tough time with the ongoing pandemic
          </p>
          <h2 className="mt-5 pl-16 text-white">Priya Choubey</h2>
        </div>

        <div>
          <img
            src="https://blinkit.com/careers/sites/default/files/2021-06/career-desktop-testimonial-keshav_1.png"
            alt="Keshav"
            style={{ width: "100%", height: "500px", objectFit: "cover" }}
          />
          <p className="-mt-44 pl-16 w-[65%] text-white">
            We list thousands of items on Blinkit and make a good number of
            sales everyday. This partnership with Blinkit has turned out to be a
            life saver during these tough time with the ongoing pandemic
          </p>
          <h2 className="mt-5 pl-16 text-white">Keshav Gupta</h2>
        </div>

        <div>
          <img
            src="https://blinkit.com/careers/sites/default/files/2021-09/career-desktop-testimonial-prakriti.png"
            alt="Prakirti"
            style={{ width: "100%", height: "500px", objectFit: "cover" }}
          />
          <p className="-mt-44 pl-16 w-[70%] text-white">
            We list thousands of items on Blinkit and make a good number of
            sales everyday. This partnership with Blinkit has turned out to be a
            life saver during these tough time with the ongoing pandemic
          </p>
          <h2 className="mt-5 pl-16 text-white">Prakirti Khemka</h2>
        </div>

        <div>
          <img
            src="https://blinkit.com/careers/sites/default/files/2024-05/career-desktop-testimonial-nalin-goyal.png"
            alt="Nalin"
            style={{ width: "100%", height: "500px", objectFit: "cover" }}
          />
          <p className="-mt-44 pl-16 w-[70%] text-white">
            We list thousands of items on Blinkit and make a good number of
            sales everyday. This partnership with Blinkit has turned out to be a
            life saver during these tough time with the ongoing pandemic
          </p>
          <h2 className="mt-5 pl-16 text-white">Nalin Goyal</h2>
        </div>

        <div>
          <img
            src="https://blinkit.com/careers/sites/default/files/2024-05/career-desktop-testimonial-paridhi-agrawal.png"
            alt="Paridhi"
            style={{ width: "100%", height: "500px", objectFit: "cover" }}
          />
          <p className="-mt-44 pl-16 w-[70%] text-white text-justify">
            We list thousands of items on Blinkit and make a good number of
            sales everyday. This partnership with Blinkit has turned out to be a
            life saver during these tough time with the ongoing pandemic
          </p>
          <h2 className="mt-5 pl-16 text-white">Paridhi Agrawal</h2>
        </div>
      </Slider>
    </div>
  );
};

export default ImageCarousel;
