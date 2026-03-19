import React, { useState } from 'react'
import Heading from '../Heading/Heading'

import Productlist from '../ProductList/ProductList'
import Cards from '../Cards/Cards'
// import Button from '../Button/Button'
import { Link } from 'react-router-dom' 

const Products = () => {

    const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'SeaFood']
    
    const [activeTab, setActiveTab] = useState('All');

    let filteredItems = activeTab === 'All'
        ? Productlist : Productlist.filter(item => item.category === activeTab)

    const renderCards = filteredItems.slice(0, 8).map(products => {
        return (
            <Cards image={products.image} title={products.name} price={products.price} />
        )
    })



    return (

        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20 '>

                <Heading highlight="Our" heading=" Products" />

                {/* Tabs */}
                <div className='flex gap-5 justify-center mt-5 flex-wrap'  >
                    {categories.map(category => {
                        return (
                            <button key={category.id}
                                className={` px-5 py-2 text-lg rounded-lg cursor-pointer
                             ${activeTab === category ? 'bg-gradient-to-b from-orange-400 to-orange-600 text-white' : 'bg-zinc-200'}`}
                                onClick={() => setActiveTab(category)}>
                                {category}
                            </button>
                        )
                    })}
                </div>

                {/* Products Listing */}
                <div className='grid md:grid-cols-4 grid-cols-1 gap-5 mt-20'>
                    {renderCards}
                </div>

                <div className='mt-10 mx-auto w-fit'>
                    {/* <Button content='View All'/> */}
                    <Link to="/allproducts" className='bg-gradient-to-b from-orange-400 to-orange-600
                       text-white px-8 py-3 rounded-lg md:text-lg  text-md
                        hover:scale-105 transition-all duration-300 hover:to-orange-700
                        cursor-pointer'>View All</Link>
                </div>

            </div>
        </section>
    )
}

export default Products

