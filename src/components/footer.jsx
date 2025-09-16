import React from 'react'

const Footer = () => {
  return (

    <footer className="  bottom-0 w-full bg-gradient-to-t from-blue-400 to-blue-200  flex flex-col h-15 py-5 justify-center items-center ">

      <div className="logo font-bold text-black text-2xl">
        <span className='text-black'>&lt;</span>
        Pass
        <span className='text-black'>OP/&gt;</span>
      </div>
      <div className='flex justify-center items-center'>Created with
        <img src="/icons/heart.png" className='w-6 mx-2 ' alt="heart" /> by UsmanCoder
      </div>
    </footer>

  )
}

export default Footer