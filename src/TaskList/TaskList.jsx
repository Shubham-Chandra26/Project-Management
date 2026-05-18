import React from 'react'
import AcceptedTask from './AcceptedTask'
import NewTask from './NewTask'
import CompletedTask from './CompletedTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
  
  return (
    <div id='tasklist' className='h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap mt-10'>
        {data && data.tasks && data.tasks.map((elem , idx)=>{

        if(elem.active){
         return <AcceptedTask  key={idx} data={elem} employeeId={data.id}/>
           }
        if(elem.newTask){
          return <NewTask key={idx} data={elem} employeeId={data.id} />
           }
        if(elem.completedTask){
          return <CompletedTask  key={idx} data={elem} />
           }
        if(elem.failedTask){
          return <FailedTask  key={idx} data={elem} />
           }
            
        })}
        


    </div>
  )
}

export default TaskList