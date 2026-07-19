"use client";

import Image from "next/image";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs } from "swiper/modules";
import { FaRegHeart } from "react-icons/fa";

import "swiper/css";
import "swiper/css/thumbs";
import ProductZoom from "./ProductZoom";
import { Button, Rating } from "@mui/material";
import QtyBox from "./QtyBox";
import { IoCartOutline } from "react-icons/io5";
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';




const ProductDetailsComponent = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const [isACtiveTab, setIsActiveTab] = useState(0);

    const [value, setValue] = useState(2);

  const images = [
    "/laysdetail.png",
    "/laysdetail.png",
    "/laysdetail.png",
  ];

  return (
    <>
    <div className="flex gap-10 items-center">
        <ProductZoom />
        <div className="content">
          <h1 className="text-[35px] font-bold text-gray-800">Lays American style cream & onion potato chips 82 g</h1>

          <div className="flex items-center gap-4 my-4">
            <p className="text-[18px] text-gray-600 font-[400]">Brand:<span>Lay's</span></p>

            <Rating name="read-only" value={4}readOnly />
            
            <span className="text-[18px] font-[400] cursor-pointer text-primary hover:text-secondary">Review (0)</span>
            


          </div>

         <div className="flex items-center gap-5 my-4">
           <div className="flex items-center justify-between my-3 gap-4">
            <span className="text-[#CB0000] text-[20px] font-bold">$25.99</span>
            <span className="text-[18px] text-gray-600 font-bold line-through">$35.99</span>

          </div>

          <p className="text-[18px] text-gray-700">Available In Stock:</p>
          <span className="text-primary font-bold">74, 878</span>


         </div>


         <p className="text-[16px] font-light text-gray-600 leading-8 pr-40">
          Enjoy the rich and creamy flavor of sour cream blended with onion seasoning in every crispy bite of Lay's American Style Cream & Onion Potato Chips. Made from carefully selected quality potatoes and cooked to golden perfection, these chips deliver a delicious crunch that makes snack time more enjoyable. Perfect for sharing with friends, family gatherings, movie nights, or satisfying your cravings anytime.

         </p>

         <div className="flex items-center gap-4 mt-8 mb-5">


          <QtyBox />

          <Button className="btn-g !px-8 !h-[45px] gap-1"><IoCartOutline size={25} />Add to cart </Button>

          <Tooltip title="Add to whishlist" placement="top">
            <Button className="!w--[45px] !min-w-[45px] !h-[45px] !rounded-full !border !border-[rgba(0,0,00.2)] !text-gray-700 hover:!bg-gray-600">
              <FaRegHeart size={20} className="text-gray-600" />
            </Button>
          </Tooltip>


    

         </div>

         
          
        </div>
   
    </div>
    




    <div  className="flex items-center gap-4 mt-8">
          <span className={`text-[18px] text-gray-800 font-[500] cursor-pointer flex pb-1 border-b-2 ${isACtiveTab === 0 ? "border-primary text-primary" : "text-gray-800 border-transparent"}`} onClick={() => setIsActiveTab(0)}>
            Description
          </span>
          <span className={`text-[22px] text-gray-800 font-[500] cursor-pointer flex pb-1 border-b-2 ${isACtiveTab === 1 ? "border-primary text-primary" : "text-gray-800 border-transparent "}`} onClick={() => setIsActiveTab(1)}>

            Reviews
          </span>

        </div>


        {

          isACtiveTab === 0 && <p  className="text-[16px] font-light text-gray-600 leading-8 pr-40">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur iure sint dicta quod, magni autem consequuntur numquam voluptate non nulla 
            soluta illum molestias quis sapiente quidem aliquam ipsam ipsum quasi!

            <br /><br />

            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur iure sint dicta quod, magni autem consequuntur numquam voluptate non nulla 
            soluta illum molestias quis sapiente quidem aliquam ipsam ipsum quasi!
            
          </p>
        }


        {

          isACtiveTab === 1 && 
          <div className="reviewSection w-[70%]">
            <h2 className="text-[18px] font-[500] text-gray-700">Customer question & answers</h2>

            <div className="scroll max-h-[300px] overflow-y-scroll flex flex-col gap-5">

           

            <div className="flex gap-4">
              <div className="imgWrapper">

                <div className="flex items-center justify-between w-[40px] h-[40px] roundded-full overflow-hidden">
                <img src={"../images/profile.png"} alt="profile image" className="w-full h-full object-cover" />


              </div>
              </div>

              <div className="info flex flex-col gap-1  w-[70%]">
                <h3 className="text-[15px] text-gray-700 font-[500]">
                  Mr mubarek
                  </h3>
                  <span  className="text-[14px] text-gray-700 font-[500]">
                    2025-08-18
                    </span>

                    <p className="text-[15px] font-light text-gray-600 leading-7">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur libero illum id quidem.
                       Excepturi neque nam impedit, aperiam a cum fugiat soluta ab, 
                       dolore provident repellendus dolor voluptatibus officiis earum! <br /> <br />
                       Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus quas hic veniam dolores dignissimos animi illo laborum eos,
                        quia alias corrupti temporibus odit nesciunt ipsa nemo corporis libero placeat reprehenderit.

                    </p>

              </div>

              <div className="w-30%] flex justify-end">
              <Rating name="read-only" value={4} readOnly size="small" />

              </div>







            </div>

<div className="flex gap-4">
              <div className="imgWrapper">

                <div className="flex items-center justify-between w-[40px] h-[40px] roundded-full overflow-hidden">
                <img src={"../images/profile.png"} alt="profile image" className="w-full h-full object-cover" />


              </div>
              </div>

              <div className="info flex flex-col gap-1  w-[70%]">
                <h3 className="text-[15px] text-gray-700 font-[500]">
                  Mr mubarek
                  </h3>
                  <span  className="text-[14px] text-gray-700 font-[500]">
                    2025-08-18
                    </span>

                    <p className="text-[15px] font-light text-gray-600 leading-7">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur libero illum id quidem.
                       Excepturi neque nam impedit, aperiam a cum fugiat soluta ab, 
                       dolore provident repellendus dolor voluptatibus officiis earum! <br /> <br />
                       Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus quas hic veniam dolores dignissimos animi illo laborum eos,
                        quia alias corrupti temporibus odit nesciunt ipsa nemo corporis libero placeat reprehenderit.

                    </p>

              </div>

              <div className="w-30%] flex justify-end">
              <Rating name="read-only" value={4} readOnly size="small" />

              </div>







            </div>
            <div className="flex gap-4">
              <div className="imgWrapper">

                <div className="flex items-center justify-between w-[40px] h-[40px] roundded-full overflow-hidden">
                <img src={"../images/profile.png"} alt="profile image" className="w-full h-full object-cover" />


              </div>
              </div>

              <div className="info flex flex-col gap-1  w-[70%]">
                <h3 className="text-[15px] text-gray-700 font-[500]">
                  Mr mubarek
                  </h3>
                  <span  className="text-[14px] text-gray-700 font-[500]">
                    2025-08-18
                    </span>

                    <p className="text-[15px] font-light text-gray-600 leading-7">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur libero illum id quidem.
                       Excepturi neque nam impedit, aperiam a cum fugiat soluta ab, 
                       dolore provident repellendus dolor voluptatibus officiis earum! <br /> <br />
                       Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus quas hic veniam dolores dignissimos animi illo laborum eos,
                        quia alias corrupti temporibus odit nesciunt ipsa nemo corporis libero placeat reprehenderit.

                    </p>

              </div>

              <div className="w-30%] flex justify-end">
              <Rating name="read-only" value={4} readOnly size="small" />

              </div>







            </div>
            <div className="flex gap-4">
              <div className="imgWrapper">

                <div className="flex items-center justify-between w-[40px] h-[40px] roundded-full overflow-hidden">
                <img src={"../images/profile.png"} alt="profile image" className="w-full h-full object-cover" />


              </div>
              </div>

              <div className="info flex flex-col gap-1  w-[70%]">
                <h3 className="text-[15px] text-gray-700 font-[500]">
                  Mr mubarek
                  </h3>
                  <span  className="text-[14px] text-gray-700 font-[500]">
                    2025-08-18
                    </span>

                    <p className="text-[15px] font-light text-gray-600 leading-7">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur libero illum id quidem.
                       Excepturi neque nam impedit, aperiam a cum fugiat soluta ab, 
                       dolore provident repellendus dolor voluptatibus officiis earum! <br /> <br />
                       Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus quas hic veniam dolores dignissimos animi illo laborum eos,
                        quia alias corrupti temporibus odit nesciunt ipsa nemo corporis libero placeat reprehenderit.

                    </p>

              </div>

              <div className="w-30%] flex justify-end">
              <Rating name="read-only" value={4} readOnly size="small" />

              </div>







            </div>
            
          



             </div>



             <div className="reviewFormn w-[70%] mt-5">
              <h2 className="text-[18px] font-[500] text-gray-700 mb-3">Add a Review</h2>
              <form className="flex flex-col gap-5">
                      <TextField 
                      id="reviewInput" 
                      label="Write a review"
                      multiline
                      rows={5}
                       variant="outlined"
                       className="w-full"
                        />
                         <Rating
        name="simple-uncontrolled"
        value={value}
        onChange={(_event, newValue) => {
         if (newValue != null) setValue(newValue);
        }}
      
      />


<div className="btnWrapper">
        <Button className="btn-g !px-5 !py-4">Submit Review</Button>
</div>


              </form>

             </div>




            

            </div>
               }










   
    
    </>
  );
};

export default ProductDetailsComponent;