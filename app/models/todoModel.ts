import mongoose from "mongoose";

export interface TodoProp {
    todoItem: string;
}

const todoSchema = new mongoose.Schema<TodoProp>(
    {
        todoItem: {
            type: String,
            required: true,
        }
    }, {
        timestamps: true,
    }
);

const TodoModelNext = mongoose.models.todoItems ||  mongoose.model('todoItems', todoSchema);

export default TodoModelNext;