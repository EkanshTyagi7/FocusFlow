import React, { useEffect, useRef, useState } from 'react'

const FocusTimer = () => {
    const [time,setTime]=useState(25*60);
    const [isRunning,setIsRunning]=useState(false);
    const intervalRef=useRef(null)

    useEffect(()=>{
        if(isRunning){
            intervalRef.current=setInterval(() => {
                setTime(prev=>prev-1);
            }, 1000);
        }
        return ()=>{
            clearInterval(intervalRef.current);
        }

    },[isRunning])


  return (
    <div>
      <h1>Focus Timer</h1>
      <p>{time}</p>
      <button onClick={()=>setIsRunning(true)}>Start</button>
      <button onClick={()=>setIsRunning(false)}>Pause</button>
      <button onClick={()=>{
        setIsRunning(false);
        setTime(25*60);
        clearInterval(intervalRef.current)
      }}>Reset</button>
    </div>
  )
}

export default FocusTimer
