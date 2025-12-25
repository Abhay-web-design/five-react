import React from 'react'

const Login = () => {
  return (
    <div className='w-full h-screen bg-linear-to-r from-indigo-500 via-purple-500 to-blue-600 flex items-center justify-center '>
      <div className='w-1/4 h-2/4 rounded-lg bg-white p-8'>
      <h3 className='text-2xl text-black text-center font-medium '>Welcome back!</h3>
      <p className='text-md text-black/50 text-center font-medium '>We miss you! Please enter your details.</p>
        <div className='flex flex-col gap-1 mt-6'>
            <label className='text-md font-bold ml-2'>E-mail</label>
            <input type="email" placeholder='Enter your Email'  className=' rounded-lg border-2 border-gray-300 px-2 py-1 outline-none' />
            <label className='text-md font-bold ml-2 mt-3'>Password</label>
            <input type="password" placeholder='Enter Password' className=' rounded-lg border-2 border-gray-300 px-2 py-1 outline-none' />
        </div>

         <input className=' w-78 rounded-lg bg-indigo-700 text-center text-white px-4 py-3 mt-5' type="submit" value="Login" />


      </div>
    </div>
  )
}

export default Login