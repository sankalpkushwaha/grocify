import React, { useEffect, useState } from 'react'

import { GoHeartFill } from "react-icons/go";
import { IoBagHandleSharp } from "react-icons/io5";
import { IoSearch } from "react-icons/io5";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import { Link } from 'react-router-dom';

const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false);

    const toggleMenu = () => {
        setShowMenu(!showMenu)
    }


    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(()=>{
        const handleScroll = ()=>{
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener('scroll', handleScroll)
        

    }, [])

    return (

        <header className={`bg-white fixed top-0 left-0 right-0 z-50 ${isScrolled ? 'shadow-lg' : ''}`}>

            <nav className='flex justify-between max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[12vh] items-center '>

                {/* Logo */}
                <Link to="/" className='text-3xl font-semibold'>
                    Gr<span className='text-orange-500 uppercase'>o</span>cify
                </Link>

                {/* Desktop Menu */}
                <ul className='md:flex gap-x-15 items-center hidden'>
                    <li>
                        <a href="#" className='font-semibold tracking-widest text-orange-500'>Home</a>
                        {/* tracking-widest: letter spacing */}
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-widest text-zinc-800 hover:text-orange-500'>About Us</a>
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-widest text-zinc-800 hover:text-orange-500'>Process</a>
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-widest text-zinc-800 hover:text-orange-500'>Contact Us</a>
                    </li>
                </ul>

                {/* Nav Action */}
                <div className='flex items-center gap-x-5'>
                    {/* Input Field */}
                    <div className='p-1 md:flex items-center border-2 border-orange-500 rounded-full hidden'>

                        <input type="text" name="text" id="text" placeholder='Search...' autoComplete='off'
                        className='focus:outline-0 flex-1 h-[2vh] px-2 '/>

                        <button className='bg-gradient-to-b from-red-500 to-orange-500 text-white w-10 h-10
                         flex justify-center items-center rounded-full text-1xl'><IoSearch /></button>

                    </div>

                    <a href="#" className='text-zinc-800 text-2xl'><GoHeartFill /></a>

                    <a href="#" className='text-zinc-800 text-2xl '><IoBagHandleSharp /> </a>

                    {/* Hamburger    */}
                    <a href="#" className='text-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>
                        {showMenu ? <TbMenu3/> : <TbMenu2/> }</a>

                </div>

                {/* Mobile Menu */}
                <ul className={` flex flex-col p-3  gap-y-10 bg-orange-300/20 items-center md:hidden shadow-xl
                        absolute top-30 -left-full transform -translate-x-1/2 backdrop-blur-2xl rounded-2xl transition-all duration-500 
                        ${showMenu ? 'left-1/2' : ""} `} >
                    <li>
                        <a href="#" className='font-semibold tracking-widest text-orange-500'>Home</a>
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-widest text-zinc-800 hover:text-orange-500'>About Us</a>
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-widest text-zinc-800 hover:text-orange-500'>Process</a>
                    </li>
                    <li>
                        <a href="#" className='font-semibold tracking-widest text-zinc-800 hover:text-orange-500'>Contact Us</a>
                    </li>

                    <li className='flex items-center  border-2 border-orange-500 rounded-full '>
                        <input type="text" name="text" id="text" placeholder='Search...' autoComplete='off'
                        className='focus:outline-0 flex-1 h-[3vh] px-2'/>

                        <button className='bg-gradient-to-b from-red-500 to-orange-500 text-white w-10 h-10 
                        flex justify-center items-center rounded-full text-1xl p-2'><IoSearch /></button>
                    </li>
                    

                </ul>
                

            </nav>
        </header>
    )
}

export default Navbar