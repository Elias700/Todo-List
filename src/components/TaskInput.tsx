import { useState } from "react";

interface TaskInputProps {
  onAddTask: (titulo: string) => void;
}

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [text, setText] = useState("");

  function handleSubmit() {
    if (text.trim() === "") {
      alert("O campo de tarefa não pode estar vazio!");
      return;
    }

    onAddTask(text);
    setText("");
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Digite sua tarefa"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleSubmit}>Adicionar tarefa</button>
    </div>
  );
}
