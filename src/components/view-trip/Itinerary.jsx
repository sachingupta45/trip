import React, { useRef, useState } from 'react'

const Itinerary = ({ trip }) => {
  const [expandedDay, setExpandedDay] = useState(null)

  const toggleDay = (dayIndex) => {
    setExpandedDay(expandedDay === dayIndex ? null : dayIndex)
  }

  const itineraryDiv = useRef(null);

  const scrollToItinerary = () => {
    itineraryDiv.current?.scrollIntoView({
         behavior: 'smooth',
         block: 'start'
         });
  }

  // Categorize activities by type
  const categorizeActivities = (activities) => {
    const categorized = {
      main: [],
      dining: [],
      accommodation: [],
      checkout: []
    }

    activities.forEach((act) => {
      const activityName = act.activity.toLowerCase()
      if (activityName.includes('dinner') || activityName.includes('lunch') || activityName.includes('breakfast') || activityName.includes('food') || activityName.includes('street')) {
        categorized.dining.push(act)
      } else if (activityName.includes('hotel') || activityName.includes('check-in') || activityName.includes('rest') || activityName.includes('relax') && activityName.includes('souvenir')) {
        categorized.accommodation.push(act)
      } else if (activityName.includes('prepare') || activityName.includes('departure') || activityName.includes('check-out')) {
        categorized.checkout.push(act)
      } else {
        categorized.main.push(act)
      }
    })

    return categorized
  }

  const getActivityIcon = (activity) => {
    const name = activity.toLowerCase()
    if (name.includes('taj')) return '🕌'
    if (name.includes('fort')) return '🏯'
    if (name.includes('tomb') || name.includes('mausoleum')) return '🪦'
    if (name.includes('mosque')) return '🕌'
    if (name.includes('bazaar') || name.includes('shop')) return '🛍️'
    if (name.includes('dinner') || name.includes('lunch') || name.includes('breakfast')) return '🍽️'
    if (name.includes('hotel') || name.includes('check-in')) return '🏨'
    if (name.includes('walk') || name.includes('stroll')) return '🚶'
    if (name.includes('sunrise')) return '🌅'
    if (name.includes('sunset')) return '🌇'
    if (name.includes('museum')) return '🏛️'
    if (name.includes('garden') || name.includes('park')) return '🌳'
    if (name.includes('trip') || name.includes('excursion')) return '🚌'
    return '📍'
  }

  const days = trip?.itinerary?.itinerary || []

  return (
    <div>
      <h2 className='font-bold text-2xl mt-8 mb-5' ref={itineraryDiv}>📅 Day-by-Day Itinerary</h2>

      {/* Days Container */}
      <div className='space-y-3'>
        {days.map((day, dayIndex) => {
          const categorized = categorizeActivities(day?.activities || [])
          
          return (
            <div key={dayIndex} className='border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition-shadow'>
              
              {/* Day Header */}
              <button
                onClick={() => [toggleDay(dayIndex), scrollToItinerary()]}
                className='w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-4 flex justify-between items-center cursor-pointer transition-colors'
              >
                <div className='flex items-center gap-3' >
                  <span className='text-lg font-bold'>Day {day.day}</span>
                  <span className='text-sm opacity-90'>{day.date}</span>
                  <span className='text-xs bg-blue-400 px-2 py-1 rounded'>
                    {day.activities?.length || 0} activities
                  </span>
                </div>
                <span className='text-xl transition-transform duration-300' style={{
                  transform: expandedDay === dayIndex ? 'rotate(180deg)' : 'rotate(0deg)'
                }}>
                  ▼
                </span>
              </button>

              {/* Day Content */}
              {expandedDay === dayIndex && (
                <div className='p-5 bg-gray-50' >
                  
                  {/* Main Activities */}
                  {categorized.main.length > 0 && (
                    <div className='mb-5'>
                      <h3 className='font-semibold text-gray-800 mb-3'>🎯 Activities & Places</h3>
                      <div className='space-y-3'>
                        {categorized.main.map((activity, actIndex) => (
                          <div key={actIndex} className='flex gap-3 p-4 bg-white rounded-lg border-l-4 border-blue-400 hover:shadow-sm transition-shadow'>
                            <div className='flex-shrink-0 text-2xl'>
                              {getActivityIcon(activity.activity)}
                            </div>
                            <div className='flex-grow'>
                              <div className='flex justify-between items-start'>
                                <div className='flex-1'>
                                  <p className='font-semibold text-gray-800'>{activity.activity}</p>
                                  {activity.location && (
                                    <p className='text-sm text-gray-600 mt-1'>📍 {activity.location}</p>
                                  )}
                                  {activity.description && (
                                    <p className='text-sm text-gray-700 mt-2'>{activity.description}</p>
                                  )}
                                </div>
                              </div>
                              <div className='flex gap-4 mt-2 text-xs text-gray-500'>
                                {activity.time && (
                                  <span>⏰ {activity.time}</span>
                                )}
                                {activity.duration && (
                                  <span>⏱️ {activity.duration}</span>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Dining */}
                  {categorized.dining.length > 0 && (
                    <div className='mb-5'>
                      <h3 className='font-semibold text-gray-800 mb-3'>🍽️ Dining</h3>
                      <div className='space-y-2'>
                        {categorized.dining.map((meal, mealIndex) => (
                          <div key={mealIndex} className='p-4 bg-white rounded-lg border-l-4 border-orange-400 hover:shadow-sm transition-shadow'>
                            <div className='flex items-start gap-3'>
                              <span className='text-2xl'>🍽️</span>
                              <div>
                                <p className='font-semibold text-gray-800'>{meal.activity}</p>
                                {meal.location && (
                                  <p className='text-sm text-gray-600 mt-1'>📍 {meal.location}</p>
                                )}
                                {meal.description && (
                                  <p className='text-sm text-gray-700 mt-2'>{meal.description}</p>
                                )}
                                <div className='flex gap-4 mt-2 text-xs text-gray-500'>
                                  {meal.time && (
                                    <span>⏰ {meal.time}</span>
                                  )}
                                  {meal.duration && (
                                    <span>⏱️ {meal.duration}</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Hotel Check-in */}
                  {categorized.accommodation.length > 0 && (
                    <div className='mb-5'>
                      <h3 className='font-semibold text-gray-800 mb-3'>🏨 Hotel & Rest</h3>
                      <div className='space-y-2'>
                        {categorized.accommodation.map((acc, accIndex) => (
                          <div key={accIndex} className='p-4 bg-white rounded-lg border-l-4 border-purple-400 hover:shadow-sm transition-shadow'>
                            <div className='flex items-start gap-3'>
                              <span className='text-2xl'>🏨</span>
                              <div>
                                <p className='font-semibold text-gray-800'>{acc.activity}</p>
                                {acc.location && (
                                  <p className='text-sm text-gray-600 mt-1'>📍 {acc.location}</p>
                                )}
                                {acc.description && (
                                  <p className='text-sm text-gray-700 mt-2'>{acc.description}</p>
                                )}
                                <div className='flex gap-4 mt-2 text-xs text-gray-500'>
                                  {acc.time && (
                                    <span>⏰ {acc.time}</span>
                                  )}
                                  {acc.duration && (
                                    <span>⏱️ {acc.duration}</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Checkout/Prepare */}
                  {categorized.checkout.length > 0 && (
                    <div className='mb-5'>
                      <h3 className='font-semibold text-gray-800 mb-3'>✈️ Departure</h3>
                      <div className='space-y-2'>
                        {categorized.checkout.map((checkout, checkIndex) => (
                          <div key={checkIndex} className='p-4 bg-red-50 rounded-lg border-l-4 border-red-400 hover:shadow-sm transition-shadow'>
                            <div className='flex items-start gap-3'>
                              <span className='text-2xl'>✈️</span>
                              <div>
                                <p className='font-semibold text-gray-800'>{checkout.activity}</p>
                                {checkout.description && (
                                  <p className='text-sm text-gray-700 mt-2'>{checkout.description}</p>
                                )}
                                <div className='flex gap-4 mt-2 text-xs text-gray-500'>
                                  {checkout.time && (
                                    <span>⏰ {checkout.time}</span>
                                  )}
                                  {checkout.duration && (
                                    <span>⏱️ {checkout.duration}</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Empty State */}
      {days.length === 0 && (
        <div className='text-center py-10'>
          <p className='text-gray-500 text-lg'>No itinerary details available yet.</p>
          <p className='text-gray-400 text-sm mt-2'>Generate an itinerary to see day-by-day plans.</p>
        </div>
      )}
    </div>
  )
}

export default Itinerary
