import { Task } from '../types';

type Props = {
  task: Task;
};

export const TaskCard: React.FC<Props> = ({ task }) => {
  let borderColor = '';

  switch (task.type) {
    case 'bug':
      borderColor = 'red';
      return (
        <div style={{ border: `2px solid ${borderColor}` }}>
          <h3>{task.title}</h3>
          <p>Status: {task.status}</p>
          <p>Severity: {task.severity}</p>
        </div>
      );

    case 'feature':
      borderColor = 'green';
      return (
        <div style={{ border: `2px solid ${borderColor}` }}>
          <h3>{task.title}</h3>
          <p>Status: {task.status}</p>
          <p>Priority: {task.priority}</p>
          {task.expectedRelease && <p>Release: {task.expectedRelease}</p>}
        </div>
      );
  }
};