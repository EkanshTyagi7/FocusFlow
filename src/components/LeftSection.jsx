import React from 'react'
import LeftSectionTopHeading from './LeftSectionTopHeading'
import TaskInput from './TaskInput'
import TaskList from './TaskList'

const LeftSection = () => {
  return (
    <div className=' w-3/5 p-4 flex flex-col rounded-2xl'>
        <LeftSectionTopHeading />
        <TaskInput />
        <TaskList />
      
    </div>
  )
}

export default LeftSection
