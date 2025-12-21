import React, { useContext,useMemo } from 'react'
import { TaskContext } from '../context/taskContext'

const LeftSectionTopHeading = () => {
    const {state}=useContext(TaskContext);
    const tasks=state.tasks;

    const pendingTasksCount = useMemo(() => {
    return tasks.filter((task)=>!task.completed).length
  }, [tasks]);


  return (
    <div className='flex flex-col gap-1.5 p-2 border-b-2 border-gray-200 mb-4'>
      <h1 className='font-bold text-3xl'>Today's Plan</h1>
      <div className='flex justify-between mb-1'>
      <p className='text-gray-600 font-medium'>Stay organized and get things done.</p>
      <span className='font-medium bg-[#EFF6FF] px-1 py-0.5 rounded-lg text-[#1818EC]'>{pendingTasksCount} Pending</span>  
      </div>

    </div>
  )
}

export default LeftSectionTopHeading
