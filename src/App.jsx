import React from 'react'
import TaskList from './components/TaskList'
import TaskInput from './components/TaskInput'
import FocusTimer from './components/FocusTimer'

const App = () => {
  return (
    <div>
      <TaskInput />
      <TaskList />
      <FocusTimer />
    </div>
  )
}

export default App
