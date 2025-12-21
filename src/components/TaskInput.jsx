import React, { useContext, useState } from 'react'
import { TaskContext } from '../context/taskContext';


const TaskInput = () => {
    const [text,setText]=useState("");
    const {dispatch}=useContext(TaskContext);

    const handleTaskCreation=()=>{
      if(text.trim()==="") return;
        const task={
            id:Date.now(),
            title:text.trim(),
            completed:false
        }
        dispatch({type:"ADD_TASK",payload:task});
        setText("");
    }

  return (
    <div className='shadow-md bg-white min-h-16 rounded-2xl flex items-stretch gap-2 py-2 px-3 justify-between mb-4'>
      <input className='grow pl-1 rounded-lg' placeholder='What are you working on?' value={text} onChange={(e)=>setText(e.target.value)}/>
      <button onClick={handleTaskCreation} className='bg-[#1313EC] text-white rounded-lg px-4 py-3 cursor-pointer'>Add Task</button>
    </div>
  )
}

export default TaskInput
