import { useContext, useCallback } from "react";
import { TaskContext } from "../context/TaskContext";

export default function TaskItem({ id, text, completed }) {
  const { tasks, setTasks } = useContext(TaskContext);

  const toggle = useCallback(() => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  }, [tasks]);

  const remove = useCallback(() => {
    setTasks(tasks.filter(t => t.id !== id));
  }, [tasks]);

  return (
    <li>
      <span
        onClick={toggle}
        style={{ textDecoration: completed ? "line-through" : "none" }}
      >
        {text}
      </span>
      <button onClick={remove}>X</button>
    </li>
  );
}