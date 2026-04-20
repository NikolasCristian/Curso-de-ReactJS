import { useEffect, useState } from "react";
// @ts-expect-error - AddTasks is a JSX file
import AddTasks from "./components/AddTasks";
// @ts-expect-error - Tasks is a JSX file
import Tasks from "./components/Tasks";
import { v4 as uuidv4 } from "uuid";
// @ts-expect-error - Title is a JSX file
import Title from "./components/Title";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      return JSON.parse(savedTasks);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    const fetchTasks = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=9",
        {
          method: "GET",
        },
      );
      const data = await response.json();
      setTasks(data);
    }
    fetchTasks();
  }, []);

  function onTaskClick(taskId: string) {
    const newTasks = tasks.map((task: { id: string; isCompleted: any }) => {
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;
    });
    setTasks(newTasks);
  }

  function onDeleteTaskClick(taskId: string) {
    const newTasks = tasks.filter((task: { id: string }) => task.id !== taskId);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(title: string, description: string) {
    const newTask = {
      id: uuidv4(),
      title: title,
      description: description,
      isCompleted: false,
    };

    setTasks([...tasks, newTask]);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="space-y-4 w-125 flex flex-col">
        <Title>Gerenciador de Tarefas</Title>
        <AddTasks onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}

export default App;
