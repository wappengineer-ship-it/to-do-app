import styles from "./App.module.css";
import { useState, useEffect } from "react";

function App () {
  const [task, setTask] = useState(""); 
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved? JSON.parse(saved) : [];
  });
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  function addTask (){
    if (task.trim() === "") return;
    setTasks([...tasks, {text: task, done: false}]);
    setTask("");
  }

  function deleteTask (indexToDelete){
    const newTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(newTasks); 
  }

  function toggleTask (indexToToggle){
    const newTasks = tasks.map((t, index) => 
      index === indexToToggle ? { ...t, done: !t.done } : t  
    );
    setTasks(newTasks)
  }

  function startEditing (index){
    setEditingIndex(index);
    setEditingText(tasks[index].text);
  }

  function saveEdit (index){
    if (editingText.trim() === "") return;

    const newTasks = tasks.map((t, i) => 
      i === index? { ...t, text: editingText } : t
    )

    setTasks(newTasks);
    setEditingIndex(null);
    setEditingText("");
  }

  return (
    <div className={styles.container}>
        <h1 className={styles.title}>My Todo App</h1>
        <div className={styles.inputRow}>
          <input 
            className={styles.input}
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a task"
          />

          <button className={styles.addButton} onClick={addTask}>Add</button>
        </div>  
         <ul className={styles.list}>
          {tasks.map((t, index) => (
            <li key={index} className={styles.listItem}> 
              {editingIndex === index? (
                <input 
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyDown={(e => {
                    if (e.key === "Enter") saveEdit(index);
                  })}
                ></input>

              ) : (
              <span 
                onClick={() => toggleTask(index)}
                className={{
                  textDecoration: t.done ? "line-through" : "none",
                  cursor: "pointer"
                }}
                >{t.text}</span> 
              )}
              <div className={styles.buttonGroup}>
                <button 
                  className={styles.editButton} 
                  onClick={() => startEditing(index)}
                >Edit</button>
                <button 
                  className={styles.deleteButton} 
                  onClick={() => deleteTask(index)}
                >Delete</button>
              </div>
            </li>
          ))}
         </ul>

         {//<p>You typed: {task}</p>
          }
    </div>
  );
};


export default App;