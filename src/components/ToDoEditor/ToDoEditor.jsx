import { Component } from "react";
import "./ToDoEditor.css"

export class ToDoEditor extends Component {
    state = {
        text: "Введіть сюди задачу" 
    }

    handleTextareaChange = (event) => {
        this.setState({text: event.currentTarget.value})
    }
    handleSubmit = (event) => {
        event.preventDefault()
        this.props.onSubmit(this.state.text)
        this.setState({ text: "Введіть сюди задачу" });
    }

    render() {
        return (
          <form className="form" onSubmit={this.handleSubmit}>
            <textarea onChange={this.handleTextareaChange} className="textarea" name="" id="" value={this.state.text}></textarea>
            <button className="btn" type="submit">Зберегти</button>
          </form>
        );
    }
}