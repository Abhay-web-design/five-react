import React from 'react'

const Progressbar = (props) => {
  return (
   <div className="flex items-center gap-2">
    <div className=' w-full h-2 flex bg-gray-300 items-center rounded-lg overflow-hidden'>
        <div className={`w-[${props.data}%] h-full bg-green-500 `}></div>
    </div>
    <p>{props.data}%</p>
   </div>
  )
}

export default Progressbar