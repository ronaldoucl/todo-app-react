export function TodoItem({ id, completed, title, toggleTodo, deleteTodo }) {
  return (
    <>
      <li>
        <label>
          <input
            type="checkbox"
            name=""
            id=""
            checked={completed}
            onChange={(e) => toggleTodo(id, e.target.checked)}
          />
          {title}
        </label>
        <button onClick={() => deleteTodo(id)} className="btn btn-danger">
          Delete
        </button>
      </li>
    </>
  );
}
