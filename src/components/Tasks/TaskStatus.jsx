import React from 'react'
import { Link } from 'react-router-dom'
import Linebar from '../Bars/Linebar'
import Statuslist from './Statuslist'

const TaskStatus = () => {
  let list = [{increment: true,
    status:"On Going",
    percent : "58"
  },
  {increment: false,
    status:"On Hold",
     percent : "78"
  },
  {increment: true,
    status:"Finished",
     percent : "80"
  }
]
  return (
    <div className='w-full bg-white rounded-lg p-5'>
        <h3 className='text-2xl font-bold '>Task Status</h3>
         <p className='text-3xl font-bold mt-5 '>54</p>
         <p className='text-sm text-gray-600 font-medium'>Task Right Now This Month</p>
         <Linebar />
           
        {list.map((elem)=>{
         return (<Statuslist obj = {elem} />)
        })}

          <Link to='/form'><input className='w-full py-2 mt-10 px-5 text-2xl text-white bg-purple-500 rounded-lg' type="button" value="Create New Task" /></Link> 
    </div>
  )
}

export default TaskStatus