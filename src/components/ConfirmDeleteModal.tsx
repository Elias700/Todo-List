
interface ConfirmDeleteModalProps {
  titulo: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDeleteModal({
  titulo,
  onConfirm,
  onCancel,
}: ConfirmDeleteModalProps) {
  return (
    <div className="overlay">
      <div className="modal">
        <p>
          Deseja excluir a tarefa: <strong>{titulo}</strong>?
        </p>

        <button onClick={onConfirm}>Excluir</button>
        <button onClick={onCancel}>Cancelar</button>
      </div>
    </div>
  );
}
