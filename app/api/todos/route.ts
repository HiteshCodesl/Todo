import { connectToMongoDB } from "@/app/config/db";
import TodoModelNext from "@/app/models/todoModel";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest){
     await connectToMongoDB();
     
     const {todoItem} = await request.json();

     try{
     const newTodo = await TodoModelNext.create({
        todoItem
     })

     if(!newTodo){
        return NextResponse.json("cannot create todos")
     }

     return NextResponse.json(newTodo)

    }catch(error){
        console.log(error);
    }
}

export async function GET(){
     await connectToMongoDB();
   try{
      const getTodo = (await TodoModelNext.find());

      if(!getTodo){
         return NextResponse.json("cannot fetch Todos")
      }
      return NextResponse.json(getTodo);
   }catch(error){
      console.log(error)
   }
}

export async function DELETE(request: NextRequest){
   await connectToMongoDB();
    const {id} = await request.json();
    console.log(id);
   try{
      const deleteTodo = await TodoModelNext.deleteOne({
         _id: id
      })
      console.log(deleteTodo);
      if(!deleteTodo){
         return NextResponse.json("cannot delete todo")
      }

      return NextResponse.json(deleteTodo);
   }
   catch(error){
      console.log(error);
   }
}

export async function PUT(request: NextRequest){

   const {id, editedText} = await request.json();
   console.log("gotted from the backend",id, editedText)
   try{
   const response = await TodoModelNext.findByIdAndUpdate(
       id,
      {todoItem: editedText},
      {new: true, runValidators: true}
   )
   console.log("response",response);
   if(!response){
      return NextResponse.json("id or todo not found")
   }

   return NextResponse.json(response);
   
   }catch(error){
      console.log(error);
   }
}