import { useState } from "react";
import useTasks from "./hooks/useTasks";
import styles from "./App.module.css";
import ToDoInput from "./ToDoInput";
import ToDoItem from "./ToDoItem";

function App () {
  const {
    tasks,
    addTask,
    deleteTask,
    toggleTask,
    saveEdit
  } = useTasks();
  
  const [editingId, setEditingId] = useState(null);

  return (
    <div className={styles.container}>
        <h1 className={styles.title}>My Todo App</h1>
          <ToDoInput onAddTask={addTask} />
          <ul className={styles.list}>
            {tasks.map((t, index) => (
              <ToDoItem 
                key={t.id}
                t={t}
                isEditing={editingId === t.id}
                onStartEdit={() => setEditingId(t.id)}
                onDelete={() => deleteTask(t.id)}
                onToggle={() => toggleTask(t.id)}
                onSave={(newText) => {
                  saveEdit(t.id, newText);
                  setEditingId(null);
                }}
                onCancelEdit={() => setEditingId(null)}
              />
            ))}
          </ul>
    </div>
  );
};

export default App;