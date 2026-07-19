import React from 'react'
import ProductSlider from './ProductSlider'
import { MdOutlineArrowRightAlt } from 'react-icons/md'
import Link from 'next/link'

const ProductRow = (props:any) => { 
  return (
       <section className="bg-white py-3">
            <div className="container">
                 <div className='flex items-center justify-between mb-5'>
         
                <h2 className='text-[20px] text-gray-800 font-[600]'>{props?.title}</h2>
                <Link href={"/"} className="flex itesm-center gap-1 text-[15px] text-gray-700 font-[600]  hover:text:primary">View All
                 <MdOutlineArrowRightAlt size={25} /></Link>


          

             
            </div>

    
                <ProductSlider />

            </div>
         </section>
    
  )
}

export default ProductRow