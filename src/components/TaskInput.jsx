import React, { useContext, useState } from 'react'
import { TaskContext } from '../context/taskContext';


const TaskInput = () => {
    const [text,setText]=useState("");
    const {dispatch}=useContext(TaskContext);

    const handleTaskCreation=()=>{
        const task={
            id:Date.now(),
            title:text,
            completed:false
        }
        dispatch({type:"ADD_TASK",payload:task});
    }

  return (
    <div>
      <input value={text} onChange={(e)=>setText(e.target.value)}/>
      <button onClick={handleTaskCreation}>Add</button>
    </div>
  )
}

export default TaskInput
