import React from 'react'
import Image from 'next/image'
// import logo from "@/public/Logo.png"
import Link from 'next/link'
import Search from './Search'
import { FaRegHeart } from "react-icons/fa6";
import { BsBag } from "react-icons/bs";
import Nav from  "../components/Nav"

const Header = () => {
  return (
<>
<div className='headeerWrapper sticky top-0 z-50 bg-white'>

  <header className='py-3 border-b-[1px] border-[rgba(0,0,0,0.1)]'>
      <div className='container flex items-center  justify-between'>
        <div className='logo'>
          <Link href={"/"}>
            <Image src={"/Logo.png"} width={150} height={45}  alt='Logo' />
              </Link>
        </div>
        <Search />

<div className='flex items-center gap-5'>
  <div className='flex items-center gap-3'>
    <Link href={"/login"} className='hover:text-primary'>
    Login
    
    </Link>
    <span>|</span>
    <Link href={"/register"} className='hover:text-primary'>Register</Link>


</div>

<div className='flex items-center gap-8 '>
  <Link href={"/wishlist"} className='relative flex group'>
  <span className='bg-[#DC2626] w-5 h-5 text-white rounded-full flex items-center justify-center absolute -top-[10px]  -right-[17px] z-50'>3</span>
    <FaRegHeart size={25} className='text-gray-700 group-hover:text-primary' />

  </Link>


  <Link href={"/cart"} className='relative flex group'>
  <span className='bg-[#DC2626] w-5 h-5 text-white rounded-full flex items-center justify-center absolute -top-[10px]  -right-[17px] z-50'>3</span>
    <BsBag  size={25} className='text-gray-700 group-hover:text-primary' />

  </Link>

</div>

      </div>
      </div>
</header>
<Nav />
</div>

</>
  )
}

export default Header