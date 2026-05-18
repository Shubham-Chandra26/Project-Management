import React, { useContext } from 'react'
import { AuthContext } from '../Context/AuthProvider'

const AllTask = () => {

    const [userData , setUserData]= useContext(AuthContext)

  if(!userData) {
    return <div className='bg-[#1c1c1c] p-5 mt-5 rounded text-white'>Loading tasks...</div>
  }

  return (
    <div className='bg-[#1c1c1c] p-5 mt-5 rounded h-70 overflow-y-auto'>

         <div className='bg-blue-700 py-2 px-2 mb-1 flex justify-between rounded sticky top-0'>
            <h2 className='text-lg font-medium w-1/6 '>Employee Name</h2>
            <h3 className='text-lg font-medium w-1/6 '>New Task</h3>
            <h5 className='text-lg font-medium w-1/6 '>Active Task</h5>
            <h5 className='text-lg font-medium w-1/6 '>Completed</h5>
            <h5 className='text-lg font-medium w-1/6 '>Failed</h5>
        </div>

    <div className=''>
        {userData && userData.length > 0 && userData.map(function(elem , idx){
            return   <div key={idx} className='border-2 border-emerald-500 bg-black py-1 px-8 mb-2 flex justify-between rounded'>
            <h2 className='text-lg  w-1/6 text-red-400'>{elem.firstName}</h2>
            <h3 className='text-lg w-1/6 text-green-400 '>{elem.taskCounts.newTask}</h3>
            <h5 className='text-lg  w-1/6 text-yellow-400'>{elem.taskCounts.active}</h5>
            <h5 className='text-lg  w-1/6 text-white'>{elem.taskCounts.completed}</h5>
            <h5 className='text-lg  w-1/6 text-red-400'>{elem.taskCounts.failed}</h5>
        </div>
        })}
    </div>
        
      
  

    </div>
  )
}

export default AllTask