import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddForm() {
    let [task, setTask] = useState("");
    let dispatch = useDispatch();

    let submitHandler = (evt) => {
        evt.preventDefault();
        console.log(task);
        dispatch(addTodo(task));
        setTask("");
    }
    return (
        <>
            <form onSubmit={submitHandler}>
                <input type="text" style={{ width: "300px", padding: "5px", borderRadius: "5px", margin: "10px" }} onChange={(evt) => setTask(evt.target.value)} value={task}></input>
                <button style={{ padding: "5px 10px", borderRadius: "5px" }}>Add Task</button>
            </form>
        </>
    );
}