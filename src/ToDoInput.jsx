import { useState } from "react";
import styles from "./ToDoInput.module.css";


function ToDoInput ({ onAddTask }){
  const [task, setTask] = useState(""); 

  function addTask (){
    if (task.trim() === "") return;
    
    onAddTask(task);
    setTask("");
  }

  return (
    <div className={styles.inputRow}>
      <input 
        className={styles.input}
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") addTask();
        }}
        placeholder="Enter a task"
      />

      <button className={styles.addButton} onClick={addTask}>Add</button>
    </div>  
  );
}

export default ToDoInput;