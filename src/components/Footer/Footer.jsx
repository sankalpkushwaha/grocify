import React from 'react'
import { IoIosArrowForward } from 'react-icons/io'

const Footer = () => {
  return (

    <footer className='bg-zinc-200 py-20 '>
        <div className='max-w-[1400px] mx-auto px-10 md:flex flex-wrap  gap-y-10'>

            <div className='flex-1 basis-[300px]'>
                <a href="#" className='text-3xl font-semibold'>
                    Gr<span className='text-orange-500 uppercase'>o</span>cify
                </a>
                <p className='text-zinc-600 my-6 max-w-[350px] '>Bred for a high content of beneficial substances. Our products are all fresh and healthy.</p>
                <h4 className='text-zinc-600 '>2025 &copy; All Right Reserved </h4>

            </div>

            <ul className='flex-1 my-10'>
                <li>
                    <h5 className='text-zinc-800 text-2xl font-semibold'>Company</h5>
                </li>
                <li className='mt-6'><a href="#" className='text-zinc-800  hover:text-orange-500'>About</a></li>
                <li className='mt-6'><a href="#" className='text-zinc-800  hover:text-orange-500'>FAQ's</a></li>
            </ul>

            <ul className='flex-1'>
                <li>
                    <h5 className='text-zinc-800 text-2xl font-semibold'>Support</h5>
                </li>
                <li className='mt-6'><a href="#" className='text-zinc-800  hover:text-orange-500'>Support center</a></li>
                <li className='mt-6'><a href="#" className='text-zinc-800  hover:text-orange-500'>Feedback</a></li>
                <li className='mt-6'><a href="#" className='text-zinc-800  hover:text-orange-500'>Contact us</a></li>
            </ul>

            <div className='flex-1 mt-10'>
                <h5 className='text-zinc-800 text-2xl font-semibold'>Stay Connected</h5>
                <p className='text-zinc-600 my-6  '>Questions or Feedback? <br /> we'd love to hear from you</p>
                <div className='flex bg-white  p-1 mt-6'>
                    <input type="email" name="email" id="email" autoComplete='off' placeholder='Email address' 
                    className='h-[5vh] pl-4 flex-1 focus:outline-none'/>
                    <button className='bg-gradient-to-b from-orange-400 to-orange-600 hover:to-orange-800 cursor-pointer rounded-lg text-white text-2xl  p-2'><IoIosArrowForward/></button>
                </div>
            </div>

        </div>
    </footer>

  )
}

export default Footer