 import { Component } from 'react'
import './App.css'
import { ToDoEditor } from './components/ToDoEditor/ToDoEditor'
import { ToDoList } from './components/ToDoList/ToDoList';
import { Filter } from './components/Filter/Filter';
import { v4 as uuidv4 } from 'uuid';
import initialToDos from "./todos.json"

class App extends Component {
  state = {
    todos: initialToDos,
    filter: ""
  }


  // Я ПОКИ ЩО ЦЕ ЗАКОМІТИЛА ДЛЯ ТОГО ЩОБ ВИДНО БУЛО СТИЛІЗАЦІЮ. ПРИ ТЕМІ З ЖИТТЄВОГО ЦИКЛУ РОЗКОМІЧУ
  // componentDidMount() {
  //   // console.log("componentDidMount");
  //   const todos = localStorage.getItem("todos");
  //   const parsedTodos = JSON.parse(todos);
  //   if (parsedTodos) {
  //     this.setState({todos: parsedTodos})
  //   }
  // }


  componentDidUpdate(prevProps, prevState) {
    // console.log("componentDidUpdate works");
    const nextTodos = this.state.todos;
    const prevTodos = prevState.todos;
    if (nextTodos !== prevTodos) {
      localStorage.setItem("todos", JSON.stringify(nextTodos))      
    }
  }

  addTodo = (todosText) => {
    const toDo = {
      id: uuidv4(),
      todo: todosText,
      completed: false
    };
    this.setState(({ todos }) =>
    ({
      todos: [...todos, toDo]
    }))
  }

  toggleCompleted = (todoId) => {
    this.setState(({ todos }) => ({
      todos: todos.map(todo => todo.id === todoId ? {...todo, completed: !todo.completed} : todo)
    }))
  }

  deleteToDo = (todoId) => {
    this.setState(prevState => ({
      todos: prevState.todos.filter(todo => todo.id !== todoId)
    }))
  }

  changeFilter = (event) => {
    this.setState({filter: event.currentTarget.value})
  }

  getVisibleTodos = () => {
    const { todos, filter } = this.state
    const normalizedFilter = filter.toLowerCase()
    return todos.filter((todoItem) => todoItem.todo.toLowerCase().includes(normalizedFilter));
  }

  render() {
    return (
      <>
        <ToDoEditor onSubmit={this.addTodo} />
        <Filter
          value={this.state.filter}
          onChangeFilter={this.changeFilter}
        />
        <ToDoList
          todos={this.getVisibleTodos()}
          onToggleCompleted={this.toggleCompleted}
          onDeleteToDo={this.deleteToDo}
        />
      </>
    );
  }
}

export default App
