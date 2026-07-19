"use client"

import { Button } from '@mui/material';
import React, { useState } from 'react'
import { LiaAngleDownSolid } from "react-icons/lia";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import {Collapse} from 'react-collapse';
import { TfiAngleUp } from "react-icons/tfi";
import RangeSlider from 'react-range-slider-input';
import Rating from '@mui/material/Rating';
import { IoIosStar } from "react-icons/io";
const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };



const Sidebar = () => {

    const [isOpenCatFilter, setIsOpenCatFilter] =   useState(true);
    const [isOpenRatingFilter, setIsOpenRatingFilter] =   useState(true);
    const [price, setprice] = useState([0, 3000]);
  return (
   <aside className='sticky top-[150px] flex flex-col gap-5'>
    <div className='box'>
        <div className='flex items-center justify-between mb-2'>
            <h3 className='text-[16px] font-[600] text-gray-700'>Shop By Category</h3>
            <Button className="!min-w-[35px] !h-[35px] !rounded-full hover:!bg-gray-200" onClick={() => setIsOpenCatFilter(!isOpenCatFilter)}>

                {
                    isOpenCatFilter ===  true ? <TfiAngleUp size={20} className='text-gray-800' /> :
                    <LiaAngleDownSolid size={20} className='text-gray-800' />


                }

            </Button>
        </div>
        <Collapse isOpened={isOpenCatFilter} >

        <div className='scroll overflow-scroll max-h-[250px]'>

     

         <FormGroup>
      <FormControlLabel control={<Checkbox color='primary'   />} label="Fruits & Vegetables" />
     <FormControlLabel control={<Checkbox  />} label="Meats & seafood" />
    <FormControlLabel control={<Checkbox  />} label="Breakfast & Bakery" />
    <FormControlLabel control={<Checkbox  />} label="Breads & Bakery" />
    <FormControlLabel control={<Checkbox  />} label="Beverages" />
     <FormControlLabel control={<Checkbox  />} label="Frozen Foods " />
    <FormControlLabel control={<Checkbox  />} label="Biscuit & snacks" />
    <FormControlLabel control={<Checkbox  />} label="Grocery & Staples" />
    

    </FormGroup>
       </div>
        </Collapse>

    </div>

    <div className='box'>
        <div className='flex items-center justify-between mb-2'>
            <h3 className='text-[16px] font-[600] text-gray-700'>Filter By price</h3>
          

        </div>

       

            <RangeSlider

            value={price}
            onInput={setprice}
            min={0}
            max={3000}
            step={5}
            
            />

             <div className='flex items-center justify-between mt-4'>
            <span className='text-gray-700 text-[14px]'>${price[0]}</span>
            <span className='text-gray-700 text-[14px]'>${price[1]}</span>

        </div>
            


        </div>



         <div className='box'>
        <div className='flex items-center justify-between mb-2'>
            <h3 className='text-[16px] font-[600] text-gray-700'>Filter By Rating</h3>
            <Button className="!min-w-[35px] !h-[35px] !rounded-full hover:!bg-gray-200" onClick={() => setIsOpenRatingFilter(!setIsOpenRatingFilter)}>

                {
                    isOpenRatingFilter ===  true ? <TfiAngleUp size={20} className='text-gray-800' /> :
                    <LiaAngleDownSolid size={20} className='text-gray-800' />


                }

            </Button>
        </div>
        <Collapse isOpened={isOpenRatingFilter} >

        <div className='scroll overflow-scroll max-h-[250px] ratingFilter'>

     

      <div className='flex flex-col  items-center'>
        <div className='item flex items-center w-full'>


        <Checkbox {...label} />
     <div className='flex items-center gap-1'>
        <IoIosStar size={20} className='text-[#ffc107]' />
        <IoIosStar size={20} className='text-[#ffc107]' />
         <IoIosStar size={20} className='text-[#ffc107]' />
         <IoIosStar size={20} className='text-[#ffc107]' />
         <IoIosStar size={20} className='text-[#ffc107]' />

     </div>

      </div>
         <div className='item flex items-center w-full'>


    <Checkbox {...label} />
     <div className='flex items-center gap-1'>
        <IoIosStar size={20} className='text-[#ffc107]' />
        <IoIosStar size={20} className='text-[#ffc107]' />
         <IoIosStar size={20} className='text-[#ffc107]' />
         <IoIosStar size={20} className='text-[#ffc107]' />
         

     </div>

      </div>
         <div className='item flex items-center w-full'>


    <Checkbox {...label} />
     <div className='flex items-center gap-1'>
        <IoIosStar size={20} className='text-[#ffc107]' />
        <IoIosStar size={20} className='text-[#ffc107]' />
         <IoIosStar size={20} className='text-[#ffc107]' />

        

     </div>

      </div>
         <div className='item flex items-center w-full'>


    <Checkbox {...label} />
     <div className='flex items-center gap-1'>
        <IoIosStar size={20} className='text-[#ffc107]' />
        <IoIosStar size={20} className='text-[#ffc107]' />




     </div>

      </div>
         <div className='item flex items-center w-full'>


    <Checkbox {...label} />
     <div className='flex items-center gap-1'>
        <IoIosStar size={20} className='text-[#ffc107]' />





     </div>

      </div>
       </div>
               </div>
        </Collapse>

    </div>



   </aside>
  )
}

export default Sidebar