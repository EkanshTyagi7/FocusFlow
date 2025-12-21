import { reducerFunction, initialState } from "../reducer/taskReducer";
import { createContext, useEffect, useReducer } from "react";

export const TaskContext = createContext(null);



export const TaskProvider = ({children}) => {
  const [state, dispatch] = useReducer(reducerFunction, initialState);

  useEffect(()=>{
    const storedTasks=localStorage.getItem("tasks");
    if(storedTasks){
      dispatch({type:"LOAD_TASKS",payload:JSON.parse(storedTasks)});
    }
  },[])

  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(state.tasks));
  },[state.tasks])

  return (
    <TaskContext.Provider value={{state,dispatch}}>
        {children}
    </TaskContext.Provider>
    
  );
};
