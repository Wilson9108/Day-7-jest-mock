import React, { useEffect, useState } from 'react'
import {fetchTasks} from '../api/tasks'
function TaskData() {
  const [taskData,setTaskData] = useState([])
    useEffect(()=>{
        async function loadTasks(){
            const data = await fetchTasks()
          setTaskData(data)
        }
        loadTasks()
    },[])
  return (
    <div>
      {taskData.map(item=>(
        <div key={item._id}>
        <h1>{item.name}</h1>
        <h1>{item.taskDescription}</h1>
        </div>
      ))}
      
    </div>
  )
}

export default TaskData
