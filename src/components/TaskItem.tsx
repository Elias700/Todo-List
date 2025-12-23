
import type { Task } from "../types/Task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <li>
      <input
        type="checkbox"
        checked={task.concluida}
        onChange={() => onToggle(task.id)}
      />
      {task.titulo} - {task.concluida ? "Concluída" : "Pendente"}
    </li>
  );
}
