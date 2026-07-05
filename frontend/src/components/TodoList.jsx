import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo, setEditingTodo, toggleComplete }) {
    if (todos.length === 0) {
        return (
            <p className="text-center text-gray-500">
                No todos found.
            </p>
        );
    }

    return (
        <div className="mt-6">
            {todos.map((todo) => (
                <TodoItem
                    key={todo._id}
                    todo={todo}
                    deleteTodo={deleteTodo}
                    setEditingTodo={setEditingTodo}
                    toggleComplete={toggleComplete}
                />
            ))}
        </div>
    );
}

export default TodoList;