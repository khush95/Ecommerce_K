import { UserButton, useUser } from '@clerk/clerk-react';
import React from 'react'
import { FaUserCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ResponsiveMenu = ({openNav, setOpenNav}) => {
    const {user} = useUser();
  return (
    <div className={`${openNav ? "left-0": "-left-[100%]"} md:hidden fixed top-0 bottom-0 flex flex-col h-screen w-[75%] z-20 
    bg-white justify-between px-8 pb-6 pt-16 text-black rounded-r-xl shadow-md transition-all`}>
        <div>
            <div className='flex item-center gap-3 justify-start'>
                {
                    user ? <UserButton size={50} /> : <FaUserCircle size={50} />
                }
                <div>
                    <h1>Hello, {user?.firstName}</h1>
                    <h1 className='text-sm text-slate-500'>Premium User</h1>
                </div>

            </div>
            <nav className='mt-10'>
                <ul className='flex flex-col gap-7 text-2xl font-semibold'>
                    <Link to={'/'} className="cursor-pointer" onClick={()=>setOpenNav(false)}><li>Home</li></Link>
                    <Link to={'/products'} className="cursor-pointer" onClick={()=>setOpenNav(false)}><li>Products</li></Link>
                    <Link to={'/about'} className="cursor-pointer" onClick={()=>setOpenNav(false)}><li>About</li></Link>
                    <Link to={'/contact'} className= "cursor-pointer" onClick={()=>setOpenNav(false)}><li>Contact</li></Link>
                   
                </ul>
            </nav>
        </div>
        <div className='text-center'>
            <h1 className='font-bold text-2xl'><span className='text-red-500 font-serif'>Z</span>aptro</h1>
            <p className='text-sm text-slate-500'>© 2024 Zaptro.com</p>
            
        </div>
    </div>
  )
}

export default ResponsiveMenu