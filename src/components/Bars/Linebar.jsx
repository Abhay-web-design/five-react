import React from 'react'

const Linebar = () => {
  return (
    <div className='mt-8 w-full h-2 flex items-center rounded-lg overflow-hidden'>
        <div className='w-[50%] h-full bg-green-500 '></div>
        <div className='w-[25%] h-full bg-red-500'></div>
        <div className='w-[25%] h-full bg-blue-500'></div>
      
    </div>
  )
}

export default Linebar