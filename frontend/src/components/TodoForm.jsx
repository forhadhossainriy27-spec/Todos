import { useState, useEffect } from "react";
import API from "../services/todoService";

function TodoForm({ fetchTodos, editingTodo, setEditingTodo }) {
    const [title, setTitle] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        try {
            if (editingTodo) {
                await API.put(`/todos/${editingTodo._id}`, {
                    title,
                });

                setEditingTodo(null);
            } else {
                await API.post("/todos", {
                    title,
                });
            }

            setTitle("");
            fetchTodos();
        } catch (error) {
            console.log(error);
        }
    };
    useEffect(() => {
        if (editingTodo) {
            setTitle(editingTodo.title);
        }
    }, [editingTodo]);
    return (
        <form
            onSubmit={handleSubmit}
            className="flex gap-3"
        >
            <input
                type="text"
                placeholder="Enter Todo..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="flex-1 border rounded-lg px-4 py-2 outline-none"
            />

            <button
                className="bg-blue-600 text-white px-5 rounded-lg hover:bg-blue-700"
            >
                {editingTodo ? "Update" : "Add"}
            </button>

            {editingTodo && (
                <button
                    type="button"
                    onClick={() => {
                        setEditingTodo(null);
                        setTitle("");
                    }}
                    className="bg-gray-500 text-white px-5 rounded-lg hover:bg-gray-600"
                >
                    Cancel
                </button>
            )}
        </form>
    );
}

export default TodoForm;