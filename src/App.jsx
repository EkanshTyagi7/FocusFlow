import React from 'react'
import TaskList from './components/TaskList'
import TaskInput from './components/TaskInput'
import FocusTimer from './components/FocusTimer'
import Header from './components/Header'
import LeftSection from './components/LeftSection'
import RightSection from './components/RightSection'

const App = () => {
  return (
    <div className='h-screen'>
      <Header />
      <div className='flex max-h-125 h-full gap-4 px-4'>
        <LeftSection />
        <RightSection />
      </div>
      {/* <TaskInput />
      <TaskList />
      <FocusTimer /> */}
    </div>
  )
}

export default App
