import React from 'react'
import HeroVideo from '../../../public/videos/homevideo.mp4'
const Video = () => {
  return (
    <div className='w-full h-full  '>
      <video className='w-full h-full object-cover ' autoPlay loop muted  src={HeroVideo}></video>
    </div>
  )
}

export default Video
