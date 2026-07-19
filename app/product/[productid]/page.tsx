"use client"

import React from 'react';

import ProductDetailsComponent from '@/app/components/ProductDetails';
import ProductRow from '@/app/components/ProductRow';



const ProductDetails = () => {
  return (
    <section className='py-10 bg-white'>
      <div className='container pb-5'>

        <ProductDetailsComponent />
      

        </div>
        
               <ProductRow title="Related Products" />
    </section>
  )
}

export default ProductDetails