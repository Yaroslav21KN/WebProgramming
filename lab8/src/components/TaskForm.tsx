import { useState, useRef, useEffect } from 'react';
import { Bug, Feature } from '../types';

type Props = {
  onAdd: (task: Bug | Feature) => void;
};

export const TaskForm: React.FC<Props> = ({ onAdd }) => {
  const [type, setType] = useState<'bug' | 'feature'>('bug');
  const [title, setTitle] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [type]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (type === 'bug') {
      onAdd({
        type: 'bug',
        id: Date.now(),
        title,
        status: 'todo',
        severity: 'low',
      });
    } else {
      onAdd({
        type: 'feature',
        id: Date.now(),
        title,
        status: 'todo',
        priority: 1,
      });
    }

    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <select
        value={type}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          setType(e.target.value as 'bug' | 'feature')
        }
      >
        <option value="bug">Bug</option>
        <option value="feature">Feature</option>
      </select>

      <input
        ref={inputRef}
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setTitle(e.target.value)
        }
        placeholder="Title"
      />

      <button type="submit">Add</button>
    </form>
  );
};