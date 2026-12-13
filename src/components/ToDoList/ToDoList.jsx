import { FaDeleteLeft } from "react-icons/fa6";
import "./ToDoList.css"

export const ToDoList = ({ todos, onToggleCompleted, onDeleteToDo}) => {
  return (
    <ul className="todos">
      {todos.map(({ id, todo, completed }) => (
        <li className="todo" key={id}>
          <input
            type="checkbox"
            checked={completed}
            onChange={() => onToggleCompleted(id)}
          />
          <p className="text">{todo}</p>
          <button
            className="deleteBtn"
            onClick={() => onDeleteToDo(id)}
          >
            <FaDeleteLeft color="white"/>
          </button>
        </li>
      ))}
    </ul>
  );
};
