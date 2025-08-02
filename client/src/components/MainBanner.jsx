import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const MainBanner = () => {
  return (
    <div className='relative'>
      {/* Banner Images */}
      <img src={assets.main_banner_bg} alt="banner" className='w-full hidden md:block'/>
      <img src={assets.main_banner_bg_sm} alt="banner" className='w-full md:hidden'/>

      {/* Content */}
      <div className='absolute inset-0 flex flex-col items-center md:items-start justify-end md:justify-center pb-24 md:pb-0 px-4 md:pl-18 lg:pl-24'>
        
        {/* Premium Gold Heading */}
        <h1 
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-center md:text-left 
          max-w-72 md:max-w-80 lg:max-w-105 leading-tight lg:leading-15 
          bg-gradient-to-r from-[#d4af37] via-[#FFD700] to-[#f9e076] bg-clip-text text-transparent"
        >
          Elegance You Can Feel, Luxury You Will Cherish.
        </h1>

        {/* Buttons */}
        <div className='flex items-center mt-6 font-medium'>
          
          {/* Shop Now - Gold Gradient */}
          <Link 
            to={"/products"} 
            className='group flex items-center gap-2 px-7 md:px-9 py-3 
            bg-gradient-to-r from-[#d4af37] via-[#FFD700] to-[#f9e076] 
            hover:from-[#FFD700] hover:via-[#f9e076] hover:to-[#d4af37] 
            transition rounded text-black font-semibold cursor-pointer'
          >
            Shop now
            <img 
              className='md:hidden transition group-focus:translate-x-1' 
              src={assets.white_arrow_icon} 
              alt="arrow" 
            />
          </Link>

          {/* Explore Deals - Minimal Style */}
          <Link 
            to={"/products"} 
            className='group hidden md:flex items-center gap-2 px-9 py-3 cursor-pointer text-[#d4af37] hover:text-[#FFD700]'
          >
            Explore deals
            <img 
              className='transition group-hover:translate-x-1' 
              src={assets.black_arrow_icon} 
              alt="arrow" 
            />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default MainBanner
