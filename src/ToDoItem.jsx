import { useState } from "react";
import styles from "./ToDoItem.module.css";
import ToDoActions from "./ToDoActions"

function ToDoItem({
    t,
    isEditing,
    onStartEdit,
    onDelete,
    onToggle,
    onSave,
    onCancelEdit,
}){
    const [editingText, setEditingText] = useState(t.text);
    
    return (
        <li className={styles.listItem}> 
            {isEditing ? (
                <input 
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") onSave(editingText);
                        if (e.key === "Escape") {
                            setEditingText(t.text);
                            onCancelEdit();
                        }
                    }}
                />
            ) : (
                <span 
                    onClick={onToggle}
                    style={{
                        textDecoration: t.done ? "line-through" : "none",
                        cursor: "pointer"
                    }}
                >{t.text}</span> 
            )}
            <ToDoActions 
                onEdit={() => {
                    setEditingText(t.text)
                    onStartEdit()
                }}
                onDelete={onDelete}
            />
        </li>
    );
}

export default ToDoItem;