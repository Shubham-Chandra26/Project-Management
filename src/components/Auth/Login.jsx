import React from 'react'

const Login = ({handleLogin}) => {

    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')

    const submitHandler = (e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail('')
        setPassword('') 
        
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 border-emerald-600 p-20 rounded-xl'>
            <form
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-col items-center justify-center '>
                <input 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value);
            
                }}
                required className='outline-none bg-transparent border-2 border-emerald-600 text-lg font-medium py-3 px-5 rounded-full placeholder: text-grey-400' type="email" placeholder="Enter your email" />

                <input 
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value);
            
                }}
                
                required className='outline-none bg-transparent border-2 border-emerald-600 text-lg font-medium py-3 px-5 mt-3 rounded-full placeholder: text-grey-400' type="password" placeholder='Enter your password' />

                <button className='text-white outline-none border-2 border-none bg-emerald-600 hover:bg-emerald-700 font-semibold text-lg py-2 px-8 mt-7 w-full rounded-full placeholder: text-white' type='submit'>Login</button>
            </form>
        </div>
    </div>
  )
}

export default Login