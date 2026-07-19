
import React from 'react'
import { IoSearchOutline } from "react-icons/io5";

const Search = () => {
  return (
    <div className='search bg-[#E6E6E6] w-[600px] h-[50px] rounded-md px-4 relative border-[1px] border-[rgba(0,0,0,0.1)]'>
        <input type='text' className='w-full h-full outline-none border-0' placeholder='search for products...' />
        <button className='w-10 h-10 rounded-full absolute  top-[5px]  right-2  z-50 flex items-center justify-center cursor-pointer hover:bg-gray-300'>
          <IoSearchOutline  size={30} className='absolute top-3 right-2 z-50' /></button>

    </div>
  )
}

export default Search