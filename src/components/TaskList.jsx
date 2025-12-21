import React, { useContext, useCallback, useMemo, useState } from "react";
import { TaskContext } from "../context/taskContext";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const { state, dispatch } = useContext(TaskContext);
  const tasks = state.tasks;

  const handleTaskDeletion = useCallback(
    (id) => {
      dispatch({ type: "DELETE_TASK", payload: id });
    },
    [dispatch]
  );

  const handleTaskToggle = useCallback(
    (id) => {
      dispatch({ type: "TOGGLE_TASK", payload: id });
    },
    [dispatch]
  );
  const pendingTasksCount = useMemo(() => {
    return tasks.filter((task)=>!task.completed).length
  }, [tasks]);

  return (
    <div>
      <p>Pending Tasks:{pendingTasksCount}</p>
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
