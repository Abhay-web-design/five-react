import React from 'react'
import Taskshow from './Taskshow'

const Tasklist = () => {
  const list = [{task:"API Integration",
    assignedDate:"12 Aug",
    status:"On Going",
    dueDate:"14 Aug",
    Priority:"High",
    AT:"John Walker",
    progress:"50"
  },
  {task:"UI Problem",
    assignedDate:"12 Aug",
    status:"On Hold",
    dueDate:"14 Aug",
    Priority:"Low",
    AT:"John Sharma",
    progress:"60"
  },
  {task:"API Integration",
    assignedDate:"12 Aug",
    status:"Finished",
    dueDate:"14 Aug",
    Priority:"Medium",
    AT:"John ",
    progress:"70"
  }
]
  return (
    <div className='w-full h-118 bg-white rounded-lg p-5 overflow-auto'>
       <h3 className='text-3xl font-bold '>Tasks</h3>
        <div className="overflow-x-auto">
    <table className="w-full border-collapse">
      <thead className="bg-gray-300 text-gray-600">
        <tr>
          <th className="p-3 text-left">Task</th>
          <th className="p-3 text-left">Assigned Date</th>
          <th className="p-3 text-left">Status</th>
          <th className="p-3 text-left">Due Date</th>
          <th className="p-3 text-left">Priority</th>
          <th className="p-3 text-left">Assigned To</th>
          <th className="p-3 text-left">Progress</th>
        </tr>
      </thead>

      <tbody>
        {list.map((elem)=>{
          return(<Taskshow obj ={elem} />)
          
        })}

      </tbody>
    </table>
  </div>


    </div>
  )
}

export default Tasklist