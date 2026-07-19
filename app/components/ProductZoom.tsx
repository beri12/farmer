"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Thumbs } from "swiper/modules";
import { Swiper, SwiperSlide, type SwiperClass, type SwiperRef } from "swiper/react";

import "swiper/css";
import "swiper/css/thumbs";
import InnerImageZoom from 'react-inner-image-zoom';

const ProductZoom = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const zoomSliderBig = useRef<SwiperRef | null>(null);
  const zoomSliderSml = useRef<SwiperRef | null>(null);

  const goToSlide = (index: number) => {
    setSlideIndex(index);

    if (zoomSliderSml.current?.swiper) {
      zoomSliderSml.current.swiper.slideTo(index);
    }

    if (zoomSliderBig.current?.swiper) {
      zoomSliderBig.current.swiper.slideTo(index);
    }
  };

  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

  const images = [
    "/images/laysdetail.png",
    "/images/laysdetail.png",
    "/images/laysdetail.png",
  ];

  return (
    <div className="imageWrapper w-[30%]">
      {/* Main Slider */}
      <div className="sliderWrapper border border-[rgba(0,0,0,0.1)] p-5 rounded-lg overflow-hidden">
        <Swiper
          modules={[Thumbs]}
          thumbs={{ swiper: thumbsSwiper }}
          className="bigSlider"
          ref={zoomSliderBig}
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="item">
                <InnerImageZoom
                zoomType="hover"
                zoomScale={1}
                src={img}
                />
                {/* <Image
                  src={img}
                  className="w-full"
                  width={400}
                  height={400}
                  alt="product image"
                /> */}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Thumbnail Slider */}
      <Swiper
        onSwiper={setThumbsSwiper}
        className="smlSlider pt-4"
        slidesPerView={3}
        spaceBetween={10}
        ref={zoomSliderSml}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div
              className={`item border p-3 cursor-pointer rounded-md ${
                slideIndex === index ? "border-black" : "border-[rgba(0,0,0,0.1)]"
              }`}
              onClick={() => goToSlide(index)}
            >
              <Image
                src={img}
                alt="product"
                className="w-full h-full object-cover"
                width={80}
                height={80}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductZoom;