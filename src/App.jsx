import { useState } from 'react'
import './App.css'
import TaskData from './components/TaskData'
import CreateTask from './components/CreateTask'
function App() {
  return (
    <>
    <h1>Hello world</h1>
    <CreateTask/>
    <TaskData/>
    </>
  )
}
export default App
