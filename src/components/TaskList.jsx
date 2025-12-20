import React, { useContext } from "react";
import { TaskContext } from "../context/taskContext";

const TaskList = () => {
  const { state } = useContext(TaskContext);
  const tasks = state.tasks;
  return (
    <div>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
