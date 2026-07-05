import { useEffect, useState } from "react";
import API from "../services/todoService";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

function Home() {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);

  const fetchTodos = async () => {
    try {
      const res = await API.get("/todos");
      setTodos(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTodo = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this todo?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/todos/${id}`);

      fetchTodos();
    } catch (error) {
      console.log(error);
    }
  };

  const toggleComplete = async (todo) => {
    try {
      await API.put(`/todos/${todo._id}`, {
        completed: !todo.completed,
      });

      fetchTodos();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-3xl font-bold text-center mb-6">
          Todo App
        </h1>

        <TodoForm
          fetchTodos={fetchTodos}
          editingTodo={editingTodo}
          setEditingTodo={setEditingTodo}
        />

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          setEditingTodo={setEditingTodo}
          toggleComplete={toggleComplete}
        />

      </div>
    </div>
  );
}

export default Home;