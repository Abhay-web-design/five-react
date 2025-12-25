import React from 'react'
 import Cards from './Cards'
const Topcards = () => {
  const arr =[{title:"Total Project",
       range:"23",
       percentage:"34.50%",
       increment :true
  },{title:"Total Tasks",
       range:"23",
       percentage:"34.50%",
       increment :true
  },
{title:"Total Bugs",
       range:"23",
       percentage:"34.50%",
       increment :false
  },{title:"Total Users",
       range:"23",
       percentage:"34.50%",
       increment :true
  }] 
  return (
    <div className='flex py-5 gap-10 w-full'>
    {  arr.map((elem)=>{
       return( <Cards obj={elem} />)
      })}
          
            
    </div>
  )
}

export default Topcards