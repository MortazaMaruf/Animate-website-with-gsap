import React from 'react'
import { Link } from 'react-router'
const HomeBottomText = () => {
  return (
    <div className='flex items-center justify-center gap-25 font-[lausanne500]'>
      <Link className='text-[6vw] uppercase border-2 border-white rounded-full leading-tight  px-8 hover:border-[#D3FD50] hover:text-[#D3FD50] transition-all duration-200' to='/projects'>Projects</Link>
      <Link className='text-[6vw] uppercase border-2 border-white rounded-full leading-tight  px-8 hover:border-[#D3FD50] hover:text-[#D3FD50] transition-all duration-200' to='/agance'>agance</Link>
    </div>
  )
}

export default HomeBottomText
