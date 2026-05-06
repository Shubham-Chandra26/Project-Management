import { useContext, useState } from 'react'
import { AuthContext } from '../Context/AuthProvider'

const CreateTask = () => {

 const [userData , setUserData]= useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskdate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    // const [newTask, setNewTask] = useState({})
    const submitHandler=(e)=>{
          e.preventDefault()
          
          if(!taskTitle || !taskDescription || !taskDate || !asignTo || !category) {
            alert('Please fill all fields')
            return
          }
         
          const taskToAdd = {
            taskTitle, 
            taskDescription, 
            taskDate, 
            category, 
            active: false, 
            newTask: true, 
            completedTask: false, 
            failedTask: false
          }

          const data = userData ? [...userData] : []
          let taskAssigned = false
          
          data.forEach(function(elem){
            if (asignTo === elem.firstName){
                elem.tasks.push(taskToAdd)
                elem.taskCounts.newTask += 1
                taskAssigned = true
            }
          })
          
          if(!taskAssigned) {
            alert('Employee not found')
            return
          }
          
          setUserData(data)
          
          setTaskTitle('')
          setCategory('')
          setAsignTo('')
          setTaskdate('')
          setTaskDescription('')
          alert('Task created and assigned successfully')
    }

  return (
            <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
            <form onSubmit={(e)=>{
                submitHandler(e)
                
            }} className='flex w-full flex-wrap items-start justify-between ' >

                <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                        <input 
                        value={taskTitle}
                        onChange={(e)=>{setTaskTitle(e.target.value)}}

                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='Make a UI design'></input>
                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                        <input
                         value={taskDate}
                        onChange={(e)=>{setTaskdate(e.target.value)}}

                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="date" placeholder='Select Date'></input>
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
                        <select
                         value={asignTo}
                        onChange={(e)=>{setAsignTo(e.target.value)}}

                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-gray-800 text-white border-[1px] border-gray-400 mb-4'>
                          <option value="">Select Employee</option>
                          {userData && userData.map((emp, idx) => (
                            <option key={idx} value={emp.firstName}>{emp.firstName}</option>
                          ))}
                        </select>
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                        <input 
                         value={category}
                        onChange={(e)=>{setCategory(e.target.value)}}

                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='Design, Dev, etc...' /> 
                    </div>
                </div>

                <div 
                className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                    <textarea 
                    
                    value={taskDescription}
                    onChange={(e)=>{setTaskDescription(e.target.value)}}
                    
                    className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400' name="" id="" cols={30} rows={10}></textarea>
                    <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
                </div>


            </form>
        </div>
  )
}

export default CreateTask