import React from 'react'
import Button from '../Button/Button'

import FreshFruits from '../../assets/fresh-fruits.png'

const Discount = () => {
    return (

        <section className='bg-zinc-200 bg-no-repeat bg-right bg-contain'  style={{backgroundImage:`url(${FreshFruits})`}}>

            <div className=' max-w-[1400px] mx-auto px-10 py-10 flex md:flex-row flex-col bg-right' >

                <span className='md:text-8xl text-5xl text-orange-600 font-bold transform md:-rotate-90 md:self-center'>20%</span>

                <div className='max-w-[700px]'>
                    <h3 className='md:text-5xl text-3xl  font-bold'>First Order <br /> Discount!</h3>

                    <p className='text-zinc-60 my-5'>Enjoy an exclusive first order discount on our grocery website! Shop fresh essentials and save big on your first purchase. Fast delivery and quality guaranteed.</p>

                    <Button content="Get a Discount" />
                </div>
            </div>

        </section>

    )
}

export default Discount
//  style={{ background: `url(${FreshFruits})`}}
// `url(${bgImage})`}