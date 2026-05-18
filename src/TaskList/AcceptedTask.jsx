import React, { useContext } from 'react'
import { AuthContext } from '../Context/AuthProvider'

const AcceptedTask = ({data, employeeId}) => {
  const [userData, setUserData] = useContext(AuthContext)

  const handleCompleted = () => {
    const updatedData = userData.map(emp => {
      if(emp.id === employeeId) {
        return {
          ...emp,
          tasks: emp.tasks.map(task => {
            if (task.taskTitle === data.taskTitle) {
              return {
                ...task,
                active: false,
                newTask: false,
                completedTask: true,
                failedTask: false
              }
            }
            return task
          }),
          taskCounts: {
            ...emp.taskCounts,
            active: emp.taskCounts.active - 1,
            completed: emp.taskCounts.completed + 1
          }
        }
      }
      return emp
    })
    setUserData(updatedData)
  }

  const handleFailed = () => {
    const updatedData = userData.map(emp => {
      if(emp.id === employeeId) {
        return {
          ...emp,
          tasks: emp.tasks.map(task => {
            if (task.taskTitle === data.taskTitle) {
              return {
                ...task,
                active: false,
                newTask: false,
                completedTask: false,
                failedTask: true
              }
            }
            return task
          }),
          taskCounts: {
            ...emp.taskCounts,
            active: emp.taskCounts.active - 1,
            failed: emp.taskCounts.failed + 1
          }
        }
      }
      return emp
    })
    setUserData(updatedData)
  }

  return (
    <div className='flex-shrink-0 h-[350px] w-[350px] p-5 bg-pink-900 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
                {data.taskDescription}
            </p>
            <div className='flex justify-between mt-4'>
                <button onClick={handleCompleted} className='bg-green-700 py-1.5 px-2 text-sm hover:bg-green-800 cursor-pointer'>Mark as completed</button>
                <button onClick={handleFailed} className='bg-red-700 py-1.5 px-2 text-sm hover:bg-red-800 cursor-pointer'>Marks as failed</button>
            </div>
           
        </div>
  )
}

export default AcceptedTask