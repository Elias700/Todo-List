import { useState } from "react";
import { TaskInput } from "./components/TaskInput";
import { TaskList } from "./components/TaskList";
import { ConfirmDeleteModal } from "./components/ConfirmDeleteModal";
import type { Task } from "./types/Task";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  function handleAddTask(titulo: string) {
    const newTask: Task = {
      id: Date.now(),
      titulo,
      concluida: false,
    };

    setTasks([...tasks, newTask]);
  }

  function handleToggleTask(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, concluida: !task.concluida }
          : task
      )
    );
  }

  // 👉 chamada quando o usuário clica em "Excluir"
  function handleRequestDelete(task: Task) {
    setTaskToDelete(task);
  }

  // 👉 confirmação do modal
  function confirmDelete() {
    if (!taskToDelete) return;

    setTasks(tasks.filter(task => task.id !== taskToDelete.id));
    setTaskToDelete(null);
  }

  // 👉 cancelar exclusão
  function cancelDelete() {
    setTaskToDelete(null);
  }

  return (
    <div>
      <h1>Lista de tarefas</h1>

      <TaskInput onAddTask={handleAddTask} />

      <TaskList
        tasks={tasks}
        onToggle={handleToggleTask}
        onDelete={handleRequestDelete}
      />

      {taskToDelete && (
        <ConfirmDeleteModal
          titulo={taskToDelete.titulo}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
}

