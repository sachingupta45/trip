import React from 'react'

const Hotels = ({ trip }) => {
    return (
        <div>
            <h2 className='font-bold text-xl mt-5'>Hotel Recommdation</h2>

            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-2'>
                {trip?.itinerary?.hotelOptions?.map((hotel, index) => (

                    <div key={index} className='border rounded-lg p-3 flex flex-col gap-2'>
                        {/* <img src={hotel.image} alt={hotel.name} className='h-32 w-full object-cover rounded-md' /> */}
                        <img src={'/placeholder.jpg'} alt={hotel.name} className='h-32 w-full object-cover rounded-md' />
                        <h3 className='font-semibold text-lg'>{hotel.name}</h3>
                        <p className='text-gray-600'>Rating: {hotel.rating} ⭐</p>
                        <p className='text-gray-800 font-bold'>Price: ${hotel.pricePerNightUSD} / night</p>
                        <a href={hotel.link} target="_blank" rel="noopener noreferrer" className='text-blue-600 underline mt-auto'>Book Now</a>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Hotels
