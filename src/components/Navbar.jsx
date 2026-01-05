import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <div className=' p-5 bg-[rgb(26,61,100)] flex justify-between'>
            <Link to="/" className='font-bold text-2xl'>MediaSearch</Link>
            <div className='flex gap-5'>
              <Link className='text-lg font-medium active:scale-95 bg-[rgb(244,244,244)] text-black rounded px-4 py-1' to="/">Search</Link>
              <Link className='text-lg font-medium active:scale-95 bg-[rgb(244,244,244)] text-black rounded px-4 py-1' to="/collection">Collection</Link>
            </div>
        </div>
    </div>
  )
}

export default Navbar