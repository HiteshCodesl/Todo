import { TodoList } from "./components/TodoList";

export default function Home() {
  return (
    <div className="mt-10 flex flex-col  gap-10 justify-center w-[70vw] mx-auto">
           
      <TodoList />
      
    </div>
  );
}
