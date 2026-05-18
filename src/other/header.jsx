import React from 'react'
import { useState } from 'react'

const Header = (props) => {
  
  const [username, setUsername] = useState('')
  
  React.useEffect(() => {
    if(!props.data){
      setUsername('Admin')
    }else{
      setUsername(props.data.firstName)
    }
  }, [props.data])

const logOutUser=()=>{
  localStorage.removeItem('loggedInUser')
  props.changeUser(null)
}
  return (
    <div className='flex items-end justify-between'>
        <h1 className='text-2xl font-medium'>Hello <br /> <span className='text-3xl font-semibold'> {username} 👋</span></h1>
        <button onClick={logOutUser} className='bg-red-500 text-white px-5 py-2 rounded-semi text-lg font-medium hover:bg-red-600 cursor-pointer'>Logout</button>
    </div>
  )
}

export default Header