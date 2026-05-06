import React, {createContext,useState,useEffect} from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()
   

const AuthProvider = ({children}) => {

  const [userdata, setUserDataState] = useState(null)

  useEffect(() => {
    // Load data from localStorage on mount
    const {employees} = getLocalStorage()
    setUserDataState(employees)
  }, [])

  // Custom setter that updates both state and localStorage
  const setUserData = (newData) => {
    setUserDataState(newData)
    localStorage.setItem('employees', JSON.stringify(newData))
  }
  
  return (
    <div>
      <AuthContext.Provider value={[userdata, setUserData]}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider