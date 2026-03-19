import React from 'react'

const Button = (props) => {
    return (
        <button className='bg-gradient-to-b from-orange-400 to-orange-600
            text-white px-8 py-3 rounded-lg md:text-lg  text-md
              hover:scale-105 transition-all duration-300 hover:to-orange-700
               cursor-pointer'>
            {props.content}
        </button>
    )
}

export default Button

