import React from 'react'
import Progressbar from '../Bars/Progressbar'
const Taskshow = (props) => {
let obj =props.obj;
let st ="";
let pt = "";
      if(obj.status == "On Going"){
        st="blue";
      }else if(obj.status == "On Hold"){
        st="red";
      }
      else{
        st="green";
      }

           if(obj.Priority == "High"){
        pt="purple";
      }else if(obj.Priority == "Medium"){
        pt="blue";
      }
      else{
        pt="orange";
      }

  return (
    <>
           <tr className='border-b border-gray-200'>
                  <td className="p-3">{obj.task}</td>
                  <td className="p-3">{obj.assignedDate}</td>
                  <td className="p-3"><span className={` text-${st}-800 bg-${st}-300 p-1 rounded-lg`}>{obj.status}</span></td>
                  <td className="p-3">{obj.dueDate}</td>
                  <td className="p-3"><span className={`text-${pt}-800 bg-${pt}-300 p-1 font-medium`}>{obj.Priority}</span></td>
                  <td className="p-3">{obj.AT}</td>
                  <td className="p-3"><Progressbar data ={obj.progress} /></td>
                </tr>
    </>
  )
}

export default Taskshow