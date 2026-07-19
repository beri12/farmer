"use client"

import React, { useState, useEffect, useRef } from 'react'
import Sidebar from '../components/Sidebar'
import ProductItem from '../components/ProductItem'

import { Button } from '@mui/material'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Pagination from '@mui/material/Pagination'

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const ProductPage = () => {

  const [sortBy, setSortBy] = useState("Name, A to Z")

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const open = Boolean(anchorEl)

  const containerRef = useRef(null)
  const productRef = useRef(null)
  const sidebarRef = useRef(null)

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  // GSAP Animation
  useEffect(() => {

    const ctx = gsap.context(() => {

      // Sidebar animation
      gsap.from(sidebarRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sidebarRef.current,
          start: "top 80%"
        }
      })

      // Product items animation
      gsap.from(".product-card", {
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: productRef.current,
          start: "top 85%"
        }
      })

      // Top strip animation
      gsap.from(".top-strip", {
        y: -40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      })

    }, containerRef)

    return () => ctx.revert()

  }, [])

  return (
    <section ref={containerRef} className='py-5 bg-white'>

      <div className='container flex gap-4'>

        {/* Sidebar */}
        <div ref={sidebarRef} className='sidebarWrapper w-[18%]'>
          <Sidebar />
        </div>

        {/* Right Content */}
        <div className='rightContet w-[82%] pl-5'>

          {/* Top Filter */}
          <div className='top-strip w-full bg-[#F1F1F1] p-2 rounded-md h-12 flex items-center justify-between px-4 sticky top-[150px] z-49'>

            <span className='text-[15px] text-gray-700 font-semibold'>
              There are 25 products
            </span>

            <div className='flex items-center gap-3'>

              <span className='text-[15px] text-gray-700 font-semibold'>
                Sort By
              </span>

              <div className='relative'>

                <Button
                  className='!bg-white !capitalize !text-gray-700 !py-[4px] !px-3'
                  onClick={handleClick}
                >
                  {sortBy}
                </Button>

                <Menu
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                >
                  <MenuItem onClick={() => {setSortBy("Name A-Z");handleClose()}}>
                    Name A to Z
                  </MenuItem>

                  <MenuItem onClick={() => {setSortBy("Name Z-A");handleClose()}}>
                    Name Z to A
                  </MenuItem>

                  <MenuItem onClick={() => {setSortBy("Price Low to High");handleClose()}}>
                    Price Low to High
                  </MenuItem>

                  <MenuItem onClick={() => {setSortBy("Price High to Low");handleClose()}}>
                    Price High to Low
                  </MenuItem>

                </Menu>

              </div>

            </div>

          </div>

          {/* Product Grid */}
          <div
            ref={productRef}
            className='grid grid-cols-5 gap-5 py-5'
          >

            <div className='product-card'><ProductItem /></div>
            <div className='product-card'><ProductItem /></div>
            <div className='product-card'><ProductItem /></div>
            <div className='product-card'><ProductItem /></div>
            <div className='product-card'><ProductItem /></div>

            <div className='product-card'><ProductItem /></div>
            <div className='product-card'><ProductItem /></div>
            <div className='product-card'><ProductItem /></div>
            <div className='product-card'><ProductItem /></div>
            <div className='product-card'><ProductItem /></div>

          </div>

          {/* Pagination */}
          <div className='flex items-center justify-center mt-5'>

            <Pagination
              count={10}
              showFirstButton
              showLastButton
            />

          </div>

        </div>

      </div>

    </section>
  )
}

export default ProductPage