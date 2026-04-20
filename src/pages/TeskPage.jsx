import { ChevronLeftIcon } from "lucide-react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import Title from "../components/Title";

function TaskPage() {
  const Navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  function onBackClick() {
    Navigate(-1);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="space-y-4 w-125">
        <div className="flex justify-center relative">
          <button onClick={onBackClick} className="absolute left-0 bottom-0">
            <ChevronLeftIcon
              size={24}
              className="text-slate-100 hover:text-slate-300 transition-colors"
            />
          </button>
          <Title>Detalhes da Tarefa</Title>
        </div>

        <div className="p-6 bg-slate-200 rounded-md shadow">
          <h2 className="text-2xl font-semibold text-slate-600">{title}</h2>
          <p className="mt-4 text-slate-600">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
