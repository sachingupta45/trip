import React from 'react'
import placeholderImg from '../../../public/placeholder.jpg'
import { Button } from "@/components/ui/button"



const information = ({ trip }) => {
    return (
        <div>
            <img src={placeholderImg} className='h-[300px] w-full object-cover rounded ' alt="placeholder" />

<div className='flex justify-between items-center mt-4'>
    
            <div className='my-5 flex flex-col gap-2'>
                <h2 className='font-bold text-2xl'>{trip?.destination}</h2>
                <div className='flex flex-wrap gap-4 text-gray-600'>
                    <h2 className='p-1 px-3 bg-gray-200 rounded-flex' >📅 {trip?.days} Days</h2>
                    <h2 className='p-1 px-3 bg-gray-200 rounded-flex'>💵 Budget: ${trip?.budget}</h2>
                    <h2 className='p-1 px-3 bg-gray-200 rounded-flex'>✈️ Travelers: {trip?.travelers}</h2>
                </div>
            </div>
            <Button>GoTo</Button>
</div>
        </div>
    )
}

export default information
