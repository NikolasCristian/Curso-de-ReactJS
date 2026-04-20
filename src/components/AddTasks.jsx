import { useState } from "react";
import Input from "./input";

function AddTasks({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      <Input
        type="text"
        placeholder="Adicionar o Titulo tarefa..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Input
        type="text"
        placeholder="Adicionar a descrição da tarefa..."
        className="w-full p-2 rounded-md border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        onClick={() => {
          if (!title.trim() || !description.trim()) {
            alert("O título e a descrição da tarefa não podem ser vazios.");
            return;
          }

          onAddTaskSubmit(title, description);
          setTitle("");
          setDescription("");
        }}
        className="w-full bg-slate-400 hover:bg-slate-500 transition-colors text-white p-2 rounded-md"
      >
        Adicionar Tarefa
      </button>
    </div>
  );
}

export default AddTasks;
