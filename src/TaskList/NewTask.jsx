import React, { useContext } from 'react'
import { AuthContext } from '../Context/AuthProvider'

const NewTask = ({data, employeeId}) => {
  const [userData, setUserData] = useContext(AuthContext)

  const handleAccept = () => {
    const updatedData = userData.map(emp => {
      if(emp.id === employeeId) {
        return {
          ...emp,
          tasks: emp.tasks.map(task => {
            if (task.taskTitle === data.taskTitle) {
              return {
                ...task,
                newTask: false,
                active: true,
                completedTask: false,
                failedTask: false
              }
            }
            return task
          }),
          taskCounts: {
            ...emp.taskCounts,
            newTask: emp.taskCounts.newTask - 1,
            active: emp.taskCounts.active + 1
          }
        }
      }
      return emp
    })
    setUserData(updatedData)
  }

  return (
    <div className='flex-shrink-0 h-[350px] w-[350px] p-5 bg-blue-600 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
                {data.taskDescription}
            </p>

            <div className='mt-4'>
                <button onClick={handleAccept} className='bg-blue-400 w-full py-1.5 px-2 text-sm hover:bg-blue-500 cursor-pointer'>Accept Task</button>
            </div>
        </div>
  )
}

export default NewTask