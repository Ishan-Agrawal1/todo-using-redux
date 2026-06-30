import { useDispatch, useSelector } from "react-redux";
import AddForm from "./AddForm";
import { deleteTodo, markAsDone } from "../features/todo/todoSlice";

export default function Todo() {
    const todos = useSelector((state) => state.todos);
    let dispatch = useDispatch();

    let handleDelete = (id) => {
        console.log("delete");
        dispatch(deleteTodo(id));
    }

    let handleDone = (id) => {
        dispatch(markAsDone(id));
    }

    return (
        <>
            <AddForm></AddForm>
            <h3>Todo List</h3>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id} style={{ marginBottom: "10px", padding: "5px" }}>
                        <span
                            style={{
                                textDecoration: todo.isDone ? "line-through" : "none"
                            }}
                        >
                            {todo.task}
                        </span>
                        &nbsp; &nbsp; &nbsp;

                        <button onClick={() => handleDelete(todo.id)} style={{ padding: '0.5rem 1rem' }}>Delete</button>
                        &nbsp;
                        <button onClick={() => handleDone(todo.id)} style={{ padding: '0.5rem 1rem' }}>Mark as Done</button>
                    </li>
                ))}
            </ul>
        </>
    );
}