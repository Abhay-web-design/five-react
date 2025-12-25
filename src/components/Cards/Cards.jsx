import React, { useEffect } from 'react'

const Cards = (props) => {
     let obj = props.obj;
     let bg = "";
     let i = "";
     let icon =(obj.increment)?"ri-arrow-up-line":"ri-arrow-down-line";
     let text = (obj.increment)?"green":"red";

      if(obj.title === "Total Project"){
      bg="purple";
      i="ri-stack-fill";
     } else if(obj.title === "Total Tasks"){
      bg="orange";
      i="ri-todo-fill";
     }else if(obj.title === "Total Bugs"){
      bg="blue";
      i="ri-bug-line"
     }else{
      bg="green";
      i="ri-team-line";
     }
     
  return (
    <>
        <div className='rounded-lg bg-white w-1/4 h-35 py-6 px-3'>
                <i className= {`${i} bg-${bg}-500 p-4 rounded-4xl text-xl text-white`} ></i>
                <p className='mt-6 text-gray-700 font-medium'>{obj.title}</p>
               <div className='flex items-center justify-between'>
                 <p className='text-2xl font-bold mt-1'>{obj.range}</p> 
                <p className={`w-1/2 px-2 text-sm font-medium text-${text}-800 bg-${text}-300 rounded-lg`}> <i className={`${icon}`}></i>{obj.percentage}</p>
                </div>
            </div>
    </>
  )
}

export default Cards