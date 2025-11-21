import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <>
        <nav className='grid grid-cols-3 items-center justify-between md:px-[2vw] py-2 font-Grotesk  max-w-7xl  m-auto'>
            <h1 className=' font-gasoek text-2xl'>MyArt</h1>
            <div className='flex justify-center'>
                <ul className='flex  text-xs gap-5 items-center bg-[#00B3FF] py-1 px-4 uppercase'>
                <li><Link href="#">Home</Link></li>
                <li><Link href="#">Story</Link></li>
                <li><Link href="#">Shop</Link></li>
                <li><Link href="#">Events</Link></li>
                
            </ul>
            </div>
            <div className='flex justify-end uppercase text-xs'>
                <Link href="#">Contact | Let’s Talk</Link>
            </div>
        </nav>
    </>
  )
}

export default Navbar