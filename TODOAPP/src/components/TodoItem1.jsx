import {useContext } from "react";
import { TodoitemsContext } from "../store/TodoContext";

import Todo from "./Todo";
function TodoItem1() {
   
  
  const {todoitems,handleDel}= useContext(TodoitemsContext);
  
  return (
    <>
     {todoitems.map((it)=>(
      <Todo key = {todoitems.task}
       tas={it.task} 
       dat={it.date} 
       delButton={handleDel}>

      </Todo>
     ))}
    </>
     
    
  );
}

export default TodoItem1;