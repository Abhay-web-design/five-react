import React from 'react'

const Statuslist = (props) => {
let obj = props.obj;
  let st ="";
 let icon =(obj.increment)?"ri-arrow-up-line":"ri-arrow-down-line";
     let text = (obj.increment)?"green":"red";

     if(obj.status == "On Going"){
        st="blue";
      }else if(obj.status == "On Hold"){
        st="red";
      }
      else{
        st="green";
      }
  return (
    <>
       <div className='flex items-center mt-3 justify-between border-b-2 border-gray-400 py-5'>
            <div className='flex items-center  gap-3'>
            <div className={`w-5 h-5 bg-${st}-500`}></div>
            <p className='text-2xl font-medium'> {obj.status}</p>
           </div>
           <p className={`w-18 px-2 text-sm font-medium text-${text}-800 bg-${text}-300 rounded-lg`}> <i className={`${icon}`}></i> {obj.percent}%</p>
           </div>
    </>
  )
}

export default Statuslist