import { useState, useEffect } from "react";

function useTasks(){
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks");
        return saved? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks])

    function addTask (taskText){
        if (taskText.trim() === "") return;

        setTasks(prevTasks => [
            ...prevTasks, {
                id: crypto.randomUUID(),
                text: taskText,
                done: false,
            }
        ]);
    }

    function deleteTask (id){
        setTasks(prevTasks => 
            prevTasks.filter(task => task.id !== id)
        );
    }

    function toggleTask (id){
        setTasks(prevTasks => 
            prevTasks.map(task => 
                task.id === id ? { ...task, done: !task.done } : task
            )
        );
    }

    function saveEdit (id, newText){
        if (newText.trim() === "") return;

        setTasks(prevTasks => 
            prevTasks.map(task => 
                task.id === id ? { ...task, text: newText } : task
            )
        );
    }

    return {
        tasks,
        addTask,
        deleteTask,
        toggleTask,
        saveEdit,
    };
}

export default useTasks;