import { CheckIcon, ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Tasks({ tasks, onTaskClick, onDeleteTaskClick }) {
  const navigate = useNavigate();

  function onSeeDetailsClick(task) {
    const query = new URLSearchParams({
      title: task.title,
      description: task.description,
    }).toString();

    navigate(`/tasks?${query}`);
  }

  return (
    <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            onClick={() => onTaskClick(task.id)}
            className={`bg-slate-400 hover:bg-slate-500 transition-colors w-full text-left text-white p-2 rounded-md flex items-center gap-2 ${
              task.isCompleted ? "line-through opacity-70" : ""
            }`}
          >
            {task.isCompleted && (
              <CheckIcon size={20} className="text-green-400" />
            )}
            {task.title}
          </button>

          <Button onClick={() => onSeeDetailsClick(task)}>
            <ChevronRightIcon size={20} />
          </Button>

          <Button onClick={() => onDeleteTaskClick(task.id)}>
            <TrashIcon size={20} />
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
