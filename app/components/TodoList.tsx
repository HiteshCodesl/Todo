"use client"

"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useEffect, useState } from "react"
import { TodoUI } from "./Todo";

export interface TodoListInterface {
  _id: string,
  todoItem: string,
  createdAt: string,
  updatedAt: string,
} 

export function TodoList() {
   const [Todo, setTodo] = useState<TodoListInterface[]>([]);
   const [todoItem , setTodoItem] = useState('');

   const HandleGetTodos =  async() => {
     const response = await axios.get('/api/todos');
     
     if(response){
       console.log(response.data);
       setTodo(response.data);
      }
    }

    useEffect(() =>{
      HandleGetTodos();
  }, [])  
  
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
    console.log("todos from todolist in edittodoui",todo)
    setTodo(Todo.filter(t =>{return t._id === todo._id ? t.todoItem = todo.todoItem : t }))
  }

  return (
    <div>
      <div>
        <h1 className="text-xl text-center mb-10 font-semibold">Todo Application</h1>
        <div className="flex gap-8">
            <Input value={todoItem} onChange={(e) => setTodoItem(e.target.value)} placeholder="Enter a todo" />
            <Button onClick={handleAddTodo} className="">Add A Todo</Button>
        </div>
      </div>
     <TodoUI Todo={Todo} onNoteDelete={deleteTodoUI} onEditNote={onEditTodoUI}/>
    </div>
  )
}
