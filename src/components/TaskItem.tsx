
import type { Task } from "../types/Task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (task: Task) => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li>
      <input
        type="checkbox"
        checked={task.concluida}
        onChange={() => onToggle(task.id)}
      />
      {task.titulo} - {task.concluida ? "Concluída" : "Pendente"}
      <button onClick={() => onDelete(task)}>
        Excluir
      </button>

    </li>
  );
}
