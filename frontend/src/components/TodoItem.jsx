function TodoItem({ todo, deleteTodo, setEditingTodo, toggleComplete }) {
    return (
        <div className="border rounded-lg p-4 mb-3 flex justify-between items-center">

            <div>
                <h3
                    className={`font-medium ${todo.completed
                        ? "line-through text-gray-400"
                        : ""
                        }`}
                >
                    {todo.title}
                </h3>
            </div>

            <div className="flex gap-2">

                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo)}
                />

                <button
                    onClick={() => setEditingTodo(todo)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                    Edit
                </button>

                <button
                    onClick={() => deleteTodo(todo._id)}
                    className="bg-red-500 hover:bg-red-600 transition text-white px-3 py-1 rounded"
                >
                    Delete
                </button>

            </div>

        </div>
    );
}

export default TodoItem;