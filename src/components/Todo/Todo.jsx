import { useState } from "react";

import {AddTodo} from "../AddTodo/AddTodo";
import {TodoList} from "../TodoList/TodoList";

export const Todo = () => {
    const [todos, setTodos]= useState([])

    const onAddTodo = (newTodoString) => {
       const newTodo = {
        id: todos.length + 1,
        title: newTodoString,
        isCompleted: false  
       } 
       setTodos([...todos, newTodo])
    }

    const onToggleTodo = (id) => {
    //     const copyTodos = [...todos];
    //     for (let i = 0; i < copyTodos?.length; i++) {
    //         const todoItem = copyTodos[i]
    //         if (copyTodos[i].id === id) {
    //             todoItem.isCompleted = !todoItem.isCompleted 
    //         }
    //     }

        // const updateTodos = todos.map((todo) => {
        //     if (todo.id === id) {
        //         return {
        //             ...todo,
        //             isCompleted: !todo.isCompleted
        //         }
        //     }
        //     return todo
        // })

        setTodos(todos.map((todo) => {
            if (todo.id === id) {
                return {
                    ...todo,
                    isCompleted: !todo.isCompleted
                }
            }
            return todo
        }))
    }

    return (
        <div>
            <AddTodo onAddTodo={onAddTodo} />
            <TodoList 
            todos={todos} 
            onTodoClick={onToggleTodo}
            />
        </div>
    )
}