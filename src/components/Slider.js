'use client'
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';


// import required modules
import { Navigation } from 'swiper/modules';
import SliderItems from './SliderItems';
const slide=[
  {
image:"/img1.jpeg",
title:"welcome",
  },
   {
image:"/imag3.jpg",
title:"explore blogs",
  },
   {
image:"img2.jpg",
title:"edit and update",
  },
 
];

export default function Slider() {
  return (
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
      {slide.map((slide, index) => (
        <SwiperSlide key={index}>
          <SliderItems
            image={slide.image}
            title={slide.title}
            description={slide.description}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}