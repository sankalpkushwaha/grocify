import React from 'react'
import Heading from '../Heading/Heading'

import { TbCircleNumber1 , TbCircleNumber2, TbCircleNumber3 , TbCircleNumber4 } from "react-icons/tb";
import { PiFactory, PiPlant } from "react-icons/pi";
import { SlBadge } from 'react-icons/sl';
import { BsTruck } from 'react-icons/bs';


const Process = () => {


    const renderSteps = steps.map(item=>{
        return(
            
            <div className={` flex flex-col justify-center items-center
            ${item.id % 2 === 0 ? 'md:-mt-80' : " "}`}>

                <span className='text-9xl text-zinc-800  outline-2 outline-offset-2 outline-dashed outline-zinc-800
                flex rounded-full h-12 w-12 items-center justify-center mt-10'>{item.number}</span>

                <div className='flex justify-center items-center gap-5 mt-5'>
                    <div>
                        <span className='flex justify-center items-center text-white  text-4xl h-15 w-15 bg-gradient-to-b from-orange-400 to-orange-600 rounded-full'>{item.icon}</span>
                    </div>
                    <div>
                        <h4 className='text-xl font-bold text-zinc-800'>{item.title}</h4>
                        <p className='text-zinc-600'>{item.para}</p>
                    </div>
                </div>

            </div>
        )
    })

    return (

        <section>

            <div className='max-w-[1400px] mx-auto px-10 md:py-20 py-10 self-end self-start self-end self-start'>

                <div className='mr-auto w-fit'>
                    <Heading highlight="Our" heading=' Process' />
                </div>

                <div className='md:flex  md:mt-40 mt-20 '>
                    {renderSteps}
                </div>

            </div>

        </section>

    )
}

export default Process

const steps = [
    {
        id: 1,
        number: <TbCircleNumber1  />, 
        title: 'Sourcing',
        para: 'It is a long established fact that a reader',
        icon: <PiPlant />,
    },
    {
        id: 2,
        number: <TbCircleNumber2  />,
        title: 'Manufacturing',
        para: 'It is a long established fact that a reader',
        icon: <PiFactory />,
    },
    {
        id: 3,
        number: <TbCircleNumber3 />,
        title: 'Quality Control',
        para: 'It is a long established fact that a reader',
        icon: <SlBadge />,
    },
    {
        id: 4,
        number: <TbCircleNumber4 />,
        title: 'Logistics',
        para: 'It is a long established fact that a reader',
        icon: <BsTruck />,
    }
]