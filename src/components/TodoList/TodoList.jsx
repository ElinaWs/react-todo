import { TodoItem } from "../TodoItem/TodoItem";
import { ToggleTodo } from "../ToggleTodo/ToggleTodo";

export const TodoList = ({todos, onTodoClick}) => {
    // console.log(props.todos);
    return(
        <div>
            { todos.map(todo => (
                <div key={todo.id}>
                <TodoItem
                    title={todo.title}
                    isCompleted={todo.isCompleted}
                />
                <ToggleTodo 
                    isCompleted={todo.isCompleted}  
                    onTodoClick={()=>onTodoClick(todo.id)} 
                />
                </div>
            ))}
        </div>
    )
}