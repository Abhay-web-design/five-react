import { useRef, useState } from "react";
import React from 'react'
import { Link } from "react-router-dom";

const Createtask = () => {
  const inputRef = useRef(null);
  const [files, setfiles] = useState([])
  const [text, settext] = useState("Choose a file or drag & drop it here.")
 
  function handleFiles(e){
 setfiles(Array.from(e))
  }

function handledrop(e){
       e.preventDefault();
    handleFiles(e.dataTransfer.files);
  }

  function handledrag(e){
     e.preventDefault();
    
  }
  
  return (
    <div className='w-full p-10 backdrop-blur-lg bg-gray-300 flex items-center justify-center'>
      <div className='p-5 bg-white rounded-lg w-1/2 '>
       <div className='flex items-center justify-between'>
         <h4 className='text-3xl text-center font-bold '>Create New Task</h4>
        <Link to='/'><i className="ri-close-line text-4xl cursor-pointer"></i></Link>
       </div>
        <form className='mt-8'>
     <div className='flex items-center justify-between gap-4' >
           <div className=' w-1/2 '>
           <p className='text-2xl font-bold'>Title</p>
          <input className='w-full mt-3 outline-none px-3 py-1 border-2 border-gray-400 rounded-lg text-lg' type="text" placeholder='Enter the Title' />
          </div>
           <div className=' w-1/2 '>
            <p className='text-2xl font-bold'>Assigned To</p>
           <select className='mt-3 text-lg  px-3 py-1 w-full border-2 border-gray-400 rounded-lg outline-none' name="" id="">
            <option value="Employee1">Employee1</option>
            <option value="Employee2">Employee2</option>
            <option value="Employee3">Employee3</option>
            <option value="Employee4">Employee4</option>
           </select>
          </div>   
      </div>    
        
         <div className='flex items-center justify-between gap-4 mt-8' >
           <div className=' w-1/2 '>
           <p className='text-2xl font-bold'>Assigned Date</p>
          <input className='w-full mt-3 outline-none px-3 py-1 border-2 border-gray-400 rounded-lg text-lg' type="date"  />
          </div>
           <div className=' w-1/2 '>
            <p className='text-2xl font-bold'>Due Date</p>
         <input className='w-full mt-3 outline-none px-3 py-1 border-2 border-gray-400 rounded-lg text-lg' type="date"  />
          </div>   
      </div> 
       

        <div className='flex items-center justify-between gap-4 mt-8' >
           <div className=' w-3/4 '>
           <p className='text-2xl font-bold'>Description</p>
          <textarea className='w-full mt-3 outline-none px-3 py-1 border-2 resize-none border-gray-400 rounded-lg text-lg' placeholder='Enter description'></textarea>
          </div>
           <div className=' w-1/4 '>
            <p className='text-2xl font-bold'>Priority</p>
           <select className='mt-3 text-lg  px-3 py-1 w-full border-2 border-gray-400 rounded-lg outline-none' name="" id="">
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
           </select>
          </div>   
      </div> 
           <div  className='mt-8'>
           <p className='text-2xl font-bold'>Upload Document</p>
           <p className='text-lg font-medium text-gray-400'>Drag and drop document to upload your support task</p>
           <div onDrop={handledrop} onDragOver={handledrag}
           onClick={()=>{inputRef.current.click()
            settext("");
           }}
          className='mt-2 w-full h-50 border-2 border-gray-400 bg-gray-200 rounded-lg border-dotted flex items-center justify-center flex-col'>
            <p  className='text-2xl font-bold  text-center'>{text}</p>
            <ul>{files.map((e)=>{return <li>{e.name}</li>
            })}</ul>
            <input multiple ref={inputRef} onChange={(e) => handleFiles(e.target.files)} hidden className='file:ml-15 file:text-black file:font-bold file:bg-white file:block file:py-2 file:px-4 file:rounded-lg mt-5' type="file" name="" id="" />
           </div>
           </div>

           <div className='flex items-center justify-end gap-3 mt-5'>
            <input className='text-md px-4 py-1 font-bold border-2 border-gray-400 rounded-lg' type="button" value="Reset Data" />
            <input  className='text-md px-4 py-1 font-bold rounded-lg border-2 border-purple-500 bg-purple-500 text-white ' type="button" value="Save Task" />
           </div>
        </form>
      </div>
    </div>
  )
}

export default Createtask