import { Task } from '../types';
import { TaskCard } from './TaskCard';

type Props = {
  tasks: Task[];
};

export const TaskBoard: React.FC<Props> = ({ tasks }) => {
  return (
    <div>
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};