import styles from "./ToDoActions.module.css";

function ToDoActions({ onEdit, onDelete }){
    return (
        <div className={styles.buttonGroup}>
            <button 
                className={styles.editButton} 
                onClick={onEdit}
            >Edit</button>
            <button 
                className={styles.deleteButton} 
                onClick={onDelete}
            >Delete</button>
        </div>
    )
}

export default ToDoActions;