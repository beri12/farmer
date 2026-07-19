"use client"

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import React, { useRef, useState } from 'react';
import { Navigation, Autoplay } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css/navigation'


const HomeSlider = () => {
  return (
    <div className='homeslider'>
        <div className='container'>
            <Swiper navigation={true} modules={[Navigation, Autoplay]}
            autoplay={{
                delay: 2500,
                disableOnInteraction: false,
            }}
             className='myswiper'>
            <SwiperSlide>
                <div className='item'>
                    <Image src={"/slider1.png"} alt='slide1' width={1344} height={514} className='w-full' />

                </div>
            </SwiperSlide>
              <SwiperSlide>
                <div className='item'>
                    <Image src={"/slider1.png"} alt='slide1' width={1344} height={514} className='w-full' />

                </div>
            </SwiperSlide>
              <SwiperSlide>
                <div className='item'>
                    <Image src={"/slider1.png"} alt='slide1' width={1344} height={514} className='w-full' />

                </div>
            </SwiperSlide>
              <SwiperSlide>
                <div className='item'>
                    <Image src={"/slider1.png"} alt='slide1' width={1344} height={514} className='w-full' />

                </div>
            </SwiperSlide>
              <SwiperSlide>
                <div className='item'>
                    <Image src={"/slider1.png"} alt='slide1' width={1344} height={514} className='w-full' />

                </div>
            </SwiperSlide>
             
        </Swiper>
        </div>

    </div>
  )
}

export default HomeSlider