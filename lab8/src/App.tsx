
import { useState } from 'react';
import { Task } from './types';
import { TaskBoard } from './components/TaskBoard';
import { TaskForm } from './components/TaskForm';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (task: Task) => {
    setTasks(prev => [...prev, task]);
  };

  return (
    <div>
      <TaskForm onAdd={addTask} />
      <TaskBoard tasks={tasks} />
    </div>
  );
}

export default App;