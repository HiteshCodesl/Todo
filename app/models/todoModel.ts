import mongoose from "mongoose";

export interface TodoProp {
    todoItem: string;
    completed: boolean;
}

const todoSchema = new mongoose.Schema<TodoProp>({
        todoItem: {
            type: String,
            required: false,
        },
           completed: {
           type: Boolean,
           default: false
         },
    },{
        timestamps: true,
})

const TodoModelNext = mongoose.models.todoItems ||  mongoose.model('todoItems', todoSchema);

export default TodoModelNext;