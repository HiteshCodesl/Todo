"use client"
import { Pencil, Trash2 } from "lucide-react"
import { TodoListInterface } from "./TodoList"
import axios from "axios"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface TodoUIProp {
  Todo: TodoListInterface[]
  onNoteDelete: (id: string) => void
  onEditNote: (data: TodoListInterface) => void;
}

interface EditTodoProp {
  id: string,
  todoItem: string
}

export function TodoUI({ Todo, onNoteDelete, onEditNote }: TodoUIProp) {

  const [currText, setCurrText] = useState('');
  const [isChanging, setIsChanging] = useState(false);
  const [editedText, setEditedText] = useState('');
  const [editingTodoId, setEditingTodoId] = useState('');

  const handleClickDelete = async ({ id }: { id: string }) => {
    console.log("id before senfing axios req", id);
    const response = await axios.delete('/api/todos', {
      data: { id: id }
    });
    if (response) {
      onNoteDelete(id)
    }
  }
  
  const handleEditTodo = async ({id, todoItem}: EditTodoProp) => {
    setIsChanging(true);
    setCurrText(todoItem);

     const data = {id, todoItem}; 
     console.log("inside handleedittodo", data);
    }  
    
    const EditRequest = async({id}: {id: string}) => {           

      const response = await axios.put('/api/todos', {id, editedText});
     if(response){
      setIsChanging(false);
      setCurrText('');
      setEditedText('');
       console.log(response.data);
      onEditNote(response.data)
     }
  }

  return (
    <div className="mt-10 ">
      {Todo.map((todos: TodoListInterface) => (

        <div  
        key={todos._id} 
        className="flex justify-between font-semibold border mt-4 p-2 items-center shadow-xl gap-4">
        {todos._id === editingTodoId && isChanging ?
        <Input value={editedText} 
        className="my-3 py-2"
        onChange={(e) => setEditedText(e.target.value)}  placeholder={currText}/>
         : 
        <p className="text-lg flex font-semibold  mt-2 p-4">{todos.todoItem}
        </p> 
        }

       {todos._id === editingTodoId && isChanging ?  
       <Button onClick={() => EditRequest({id: todos._id})}>
           Edit a Todo
        </Button>
         :
        <div className="flex gap-5">
        <Pencil onClick={() =>{ 
        handleEditTodo({id: todos._id, todoItem: todos.todoItem}),
        setEditingTodoId(todos._id)
        }} 
        />
        <Trash2 onClick={() => handleClickDelete({ id: todos._id })} />
        </div>
        }
        </div>

      ))}
    </div>
  )
}

