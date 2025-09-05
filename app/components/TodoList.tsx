"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useEffect, useState } from "react"
import { TodoUI } from "./Todo";

export interface TodoListInterface {
  _id: string,
  todoItem: string,
  completed: boolean,
  createdAt: string,
  updatedAt: string,
} 

export function TodoList() {
   const [Todo, setTodo] = useState<TodoListInterface[]>([]);
   const [todoItem , setTodoItem] = useState('');
   const [isSearched, setIsSearched] = useState<TodoListInterface[]>(Todo);

   const HandleGetTodos =  async() => {
     const response = await axios.get('/api/todos');
     
     if(response){
       setTodo(response.data);
      }
    }

    useEffect(() =>{
      HandleGetTodos();
  }, []);  

      const handleAddTodo = async() =>{
        const response = await axios.post('/api/todos', {todoItem});

        if(response){
            console.log(response.data);
            addTodoUI(response.data);
            setTodoItem('');
        }
    }

  const addTodoUI = (newNote: TodoListInterface ) =>{
        setTodo((prev) => [...prev, newNote])
    } 
  
  const deleteTodoUI = (_id: string) => {
    setTodo(Todo.filter(Todo => Todo._id !== _id))
  }

  const onEditTodoUI = (todo: TodoListInterface) =>{
    setTodo(prev => prev.map(t => t._id === todo._id ? 
      {...t , todoItem: todo.todoItem}: t ))
  }

  const handleTodoSearch = () =>{
   const todo =  Todo.filter(t =>t.todoItem.includes(todoItem.toLowerCase()) );
   console.log(todo);
    setIsSearched(todo);
  }

  return (
    <div>
      <div>
        <h1 className="text-xl text-center mb-10 font-semibold">Todo Application</h1>
        <div className="flex gap-8">
            <Input value={todoItem} onChange={(e) => setTodoItem(e.target.value)} placeholder="Enter a todo" />
            <div className="flex gap-4">
            <Button onClick={handleAddTodo} className="">Add A Todo</Button>
            <Button onClick={handleTodoSearch}>Search Todo</Button>
            </div>
        </div>
      </div>
     <TodoUI Todo={Todo} onNoteDelete={deleteTodoUI} onEditNote={onEditTodoUI} isSearched={isSearched} />
    </div>
  )
}
