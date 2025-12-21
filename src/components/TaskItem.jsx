import React from "react";
import { memo } from "react";
import { Trash2, Check } from "lucide-react";

const TaskItem = ({ task, onDelete, onToggle }) => {
  return (
    <div className={`min-h-14 flex items-center justify-between pr-11 px-3 mb-2 rounded-2xl font-medium ${task.completed?"bg-[#F8F9FA] shadow-lg":"bg-white shadow-md"}`}>
      <div className="flex items-center gap-3 text-[20px]">
        <label className={`w-5 h-5 rounded-full border-2 flex items-center justify-center cursor-pointer ${task.completed ? 'bg-[#1313EC] border-[#1313EC]' : 'border-gray-400 bg-white'}`}>
          <input
            type="checkbox"
            className="hidden"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
          {task.completed && <Check className="w-3 h-3 text-white" />}
        </label>
        <p className={`whitespace-nowrap ${task.completed?"line-through":"no-underline"}`}>{task.title}</p>
      </div>
      <button className="cursor-pointer" onClick={() => onDelete(task.id)}><Trash2 /></button>
    </div>
  );
};

export default memo(TaskItem);
