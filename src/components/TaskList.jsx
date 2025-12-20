import React, { useContext } from "react";
import { TaskContext } from "../context/taskContext";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const { state, dispatch } = useContext(TaskContext);
  const tasks = state.tasks;

  const handleTaskDeletion = (id) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };

  const handleTaskToggle = (id) => {
    dispatch({ type: "TOGGLE_TASK", payload: id });
  };

  return (
    <div>
      <ul>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={handleTaskDeletion}
            onToggle={handleTaskToggle}
          />
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
