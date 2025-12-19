import { reducerFunction, initialState } from "../reducer/taskReducer";
import { createContext, useReducer } from "react";

export const TaskContext = createContext(null);

export const TaskProvider = ({children}) => {
  const [state, dispatch] = useReducer(reducerFunction, initialState);

  return (
    <TaskContext.Provider value={{state,dispatch}}>
        {children}
    </TaskContext.Provider>
    
  );
};
