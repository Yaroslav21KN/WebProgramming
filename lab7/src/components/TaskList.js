import { useContext, useMemo } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const { tasks, filter } = useContext(TaskContext);

  const filtered = useMemo(() => {
    if (filter === "active") return tasks.filter(t => !t.completed);
    if (filter === "completed") return tasks.filter(t => t.completed);
    return tasks;
  }, [tasks, filter]);

  return (
    <ul>
      {filtered.map(task => (
        <TaskItem key={task.id} {...task} />
      ))}
    </ul>
  );
}