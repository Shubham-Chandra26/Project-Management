import React, {createContext,useState,useEffect} from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()
   

const AuthProvider = ({children}) => {

  const [userdata, setUserdata] = useState(null)

  useEffect(() => {
    // ensure storage has baseline data when provider mounts
    setLocalStorage()
    const {employees, admins} = getLocalStorage()
    console.log('AuthProvider loaded data', { employees, admins })
    setUserdata({employees, admins})
  }, [])
  
  return (
    <div>
      <AuthContext.Provider value={userdata}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider