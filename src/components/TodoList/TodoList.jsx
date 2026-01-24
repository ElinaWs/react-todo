import { TodoItem } from "../TodoItem/TodoItem";

export const TodoList = (props) => {
    console.log(props.todos);
    return(
        <div>
            { props.todos.map(todo => (
                <TodoItem todo={todo} key={todo.id} />
            ))}
        </div>
    )
}