import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './Context/AuthProvider'

const App = () => {

  const [user, setuser] = useState(null)

  const authdata=useContext(AuthContext)
  
  useEffect(() => {
      const loggedInUser=localStorage.getItem("loggedInUser")
      if(loggedInUser){
        setuser(JSON.parse(loggedInUser).role)
      }
  }, [authdata])
  
  const handleLogin= (email,password)=>{
    if(email=='admin@example.com' && password=='123'){
      setuser("admin")
      localStorage.setItem("loggedInUser", JSON.stringify({email, role: "admin"}))
    }
    else if(authdata && authdata.employees.find(e=>email == e.email && password == e.password)){
      setuser("employee")
      localStorage.setItem("loggedInUser", JSON.stringify({email, role: "employee"}))   
    }
    else{
      alert("Invalid credentials")
    }

  }

  const data=useContext(AuthContext)
  return (
    <>
      {!user ?<Login handleLogin={handleLogin} /> : ''}
      {user == "admin" ? <AdminDashboard  /> : <EmployeeDashboard />}

    </>
  )
}

export default App