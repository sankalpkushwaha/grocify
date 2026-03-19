import React from 'react'

import Grocery from '../../assets/grocery.png'
import Button from '../Button/Button'

const Hero = () => {
  return (
    <section>

        <div className='max-w-[1400px] mx-auto px-10 flex  items-center md:pt-30 pt-35 min-h-screen  md:flex-row flex-col'>
            {/* Hero Content */}
            <div className='max-w-[600px] mx-auto'>
                <span className='bg-orange-200 text-orange-500 text-lg px-5 py-2 rounded-full'>Export Best Quality...</span>
                <h1 className='md:text-7xl/20 text-5xl/12 font-bold mt-4'>
                    Tasty Organic <br /> <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggies</span> <br /> In Your City
                </h1>
                <p className='text-zinc-600 md:text-lg text-md mt-5 mb-10'>
                    Bred for a high content of beneficial substances. Our products are all fresh and healthy.    
                </p>

                <Button content="Shop Now" />

            </div>
            {/* Hero Image */}
            <div className='max-w-[600px] mx-auto'>
                <img src={Grocery} alt="Hero Image" />
            </div>

        </div>

    </section>
  )
}

export default Hero