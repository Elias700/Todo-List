import { useState } from "react";
import { TaskInput } from "./components/TaskInput";
import { TaskList } from "./components/TaskList";
import type { Task } from "./types/Task";


export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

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

  return (
    <div>
      <h1>Lista de tarefas</h1>

      <TaskInput onAddTask={handleAddTask} />

      <TaskList
        tasks={tasks}
        onToggle={handleToggleTask}
      />
    </div>
  );
}
