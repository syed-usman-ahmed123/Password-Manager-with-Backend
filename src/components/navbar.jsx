import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-gradient-to-b from-blue-400 to-blue-200   '>
      <div className="flex justify-between py-5 h-15 items-center px-8 ">

        <div className="logo font-bold text-black text-2xl">
          <span className='text-black'>&lt;</span>
          Pass
          <span className='text-black'>OP/&gt;</span>
        
        </div>
        {/* <ul>
            <li className='flex gap-4'>
                <a href="/" className='hover:font-bold hover:text-white'>Home</a>
                <a href="/" className='hover:font-bold hover:text-white'>About</a>
                <a href="/" className='hover:font-bold hover:text-white'>Services</a>
                <a href="/" className='hover:font-bold hover:text-white'>Contact</a>
            </li>
        </ul> */}
        <button className='text-blac  my-5 rounded-full flex justify-between items-center  ring ring-black  '>
          <img src="/icons/github.png" className='w-8 px-1 py-1.5 '  alt="github" />
          <span className='font-bold px-2'>Github</span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar 