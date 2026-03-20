import { useState } from "react";
import "./Todo.scss"

export default function Todo() {

    const [tasks, setTasks] = useState(["Test", "lol"]);
    const [newTask, setNewTask] = useState("")

    function handleInputChange(event) {
        setNewTask(event.target.value)
    }

    function addTask() {
        if (newTask.trim() !== "") {
            setTasks(t => [...t, newTask])
            setNewTask("")
        } else {
            alert("Please enter a task name")
        }

    }

    function deleteTask(i) {
        const updatedTasks = tasks.filter((_, index) => index !== i);
        setTasks(updatedTasks);
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] = 
            [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function moveTaskdown(index) {
  if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = 
            [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }


    return (
        <>
            <div className="to-do-list"><h1>ToDo List</h1></div>
            <div>
                <input type="text" placeholder="Task..." value={newTask} onChange={handleInputChange} />
                <button type="button" className="add-btn" onClick={addTask}>Add</button>
            </div>
            <ol>
                {tasks.map((task, i) => <li key={i}>
                    <span className="text">{task}</span>
                    <button type="button" className="delete-btn" onClick={() => deleteTask(i)}>Delete</button>
                    <button type="button" className="move-btn" onClick={() => moveTaskUp(i)}>&#8593;</button>
                    <button type="button" className="move-btn" onClick={() => moveTaskdown(i)}>&#8595;</button>
                </li>)}
            </ol>
        </>
    )
}