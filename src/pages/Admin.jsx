import React from 'react'
import Topcards from '../components/Cards/Topcards'
import Tasklist from '../components/Tasks/Tasklist'
import TaskStatus from '../components/Tasks/TaskStatus'

const Admin = () => {
 
  return (
    <div className='w-full h-screen p-5 bg-[#E7E7E7]'>
        <h2 className='text-3xl font-bold'>Hello Admin 👋</h2>
         <div className='w-55 mt-2 h-1 rounded-lg bg-purple-500'></div>
         <div className='w-full flex'>
              <div className='w-9/13 px-5 h-full'>
               <Topcards />
                  <Tasklist />
              </div>
              <div className='w-1/3 p-5'>
                <TaskStatus />
              </div>
         </div>
    </div>
  )
}

export default Admin