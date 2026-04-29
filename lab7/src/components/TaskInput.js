import { useState, useContext, useRef } from "react";
import { TaskContext } from "../context/TaskContext";

export default function TaskInput() {
  const [text, setText] = useState("");
  const { tasks, setTasks } = useContext(TaskContext);
  const inputRef = useRef();

  const addTask = () => {
    if (!text.trim()) return;

    setTasks([...tasks, {
      id: Date.now(),
      text,
      completed: false
    }]);

    setText("");
    inputRef.current.focus();
  };

  return (
    <div>
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addTask}>Add</button>
    </div>
  );
}