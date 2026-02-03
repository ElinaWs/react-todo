export const ToggleTodo = ({isCompleted, onTodoClick}) => {
    return (
        <button onClick={onTodoClick}>
            {!isCompleted ? 'yes' : 'no'}
        </button>
    )
}