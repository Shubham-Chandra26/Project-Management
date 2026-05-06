import React from 'react'

const CompletedTask = ({data}) => {
  return (
   <div className='flex-shrink-0 h-[350px] w-[350px] p-5 bg-green-600 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate} </h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
                {data.taskDescription}
            </p>

            <div className='mt-2'>
                <button disabled className='w-full bg-green-400 py-1.5 px-2 text-sm opacity-75 cursor-not-allowed'>Completed ✓</button>
            </div>
        </div>
  )
}

export default CompletedTask