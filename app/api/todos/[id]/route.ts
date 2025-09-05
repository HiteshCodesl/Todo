import TodoModelNext from "@/app/models/todoModel";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request: NextRequest, context: {params: Promise<{id: string}> }){

    const id = (await context.params).id;

    const {completed} = await request.json();

    try{
    const response = await TodoModelNext.findByIdAndUpdate(
        id,
        { completed: completed},
        {new: true, runValidators: true}
    )

    if(!response){
       return NextResponse.json("Incorrect Id or Completed Status")
    }
        return NextResponse.json(`todos updated - ${completed}`)
    }catch(error){
        console.log(error);
    }
}