import React from 'react'
import { memo } from 'react';

const TaskItem = ({task,onDelete,onToggle}) => {
    console.log("Task rendered",task.id);
  return (
    <div>
      {task.title}
      <input type="checkbox" checked={task.completed} onChange={()=>onToggle(task.id)} />
      <button onClick={()=>onDelete(task.id)}>Delete</button>
    </div>
  )
}

export default memo(TaskItem)