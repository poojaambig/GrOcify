import React, { useEffect, useState } from 'react'
import { IoIosHeart } from "react-icons/io";
import { HiShoppingBag } from "react-icons/hi2";
import { IoSearchSharp } from "react-icons/io5";
import { TbMenu2,TbMenu3  } from "react-icons/tb";
import { Link } from 'react-router-dom'


const Navbar = () => {
    const[showMenu, setShowMenu]=useState(false);
    const[isScrolled, setIsScrolled]=useState(false);

    const toggleMenu=()=>{
        setShowMenu(!showMenu);
    }

    useEffect(()=>{
        const handleScroll = ()=>{
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener("scroll",handleScroll)
        return window.removeEventListener('scroll',handleScroll)
    })  
  return (
    <header className={`bg-white-fixed top-0 left-0 right-0 z-50 ${isScrolled ? 'drop-shadow-[0_4px_25px_rgba(0,0,0,0.9)]': ""}`}>
        <nav className="max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center overflow-hidden">
            {/* Logo */}
            <Link to="/" className="text-3xl font-bold">
                Gr<span className="text-green-500">O</span>cify
            </Link>


            {/* Desktop menu */}
            <ul className='md:flex items-center gap-x-15 hidden'>
                <li>
                    <a href="#home" className='font-semibold tracking-wider text-zinc-800 hover:text-green-500'>Home</a>
                </li>
                <li>
                    <a href="#Products" className='font-semibold tracking-wider  text-zinc-800 hover:text-green-500'>Products</a>
                </li>
                <li>
                    <a href="#Process" className='font-semibold tracking-wider  text-zinc-800 hover:text-green-500'>Process</a>
                </li>
                <li>
                    <a href="#contact-us" className='font-semibold tracking-wider  text-zinc-800 hover:text-green-500'>Contact Us</a>
                </li>
            </ul>
                {/* Nav Action */}
                <div className='flex items-center gap-x-5'>
                    {/* input field */}
                    <div className='md:flex p-1 border-2 border-green-500 rounded-full hidden'>
                        <input type="text" name="text" id="text" placeholder="Search..." autoComplete='off'
                        className='flex h-[5vh] px-3 focus:outline-none'></input>
                    <button className='bg-gradient-to-b from-zinc-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-2xl'>
                        <IoSearchSharp />
                    </button>
                </div>
                    <a href='#' className='text-zinc-800 text-2xl'>
                        <IoIosHeart />
                    </a>
                    <a href='#' className='text-zinc-800 text-2xl'>
                        <HiShoppingBag />
                    </a>
                    {/* Hemberger */}
                    <a href='#' className='text-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>
                        {showMenu ?  <TbMenu3 /> : <TbMenu2 />}
                    </a>    ``
                </div>

                {/* Mobile menu */}
            <ul className={`flex flex-col gap-y-12 bg-green-500/15 backdrop-blur-xl shadow-xl rounded-xl p-10 items-center gap-x-15 md:hidden absolute top-30 left-full transform -translate-x-1/2 transition-all duration-500 ${showMenu ? 'left-1/2' : ""}`}>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-green-500'>Home</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider  text-zinc-800 hover:text-green-500'>About Us</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider  text-zinc-800 hover:text-green-500'>Process</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider  text-zinc-800 hover:text-green-500'>Contact Us</a>
                </li> 
                <li className='flex p-1 border-2 border-green-500 rounded-full md:hidden'>
                    <input type="text" name="text" id="text" placeholder="Search..." autoComplete='off'
                        className='flex h-[5vh] px-3 focus:outline-none'></input>
                    <button className='bg-gradient-to-b from-zinc-400 to-green-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-2xl'>
                        <IoSearchSharp />
                    </button>
                </li>

            </ul>

        </nav>
    </header>
  )  
}

export default Navbar
