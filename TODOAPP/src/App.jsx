import AppName from "./components/AddNAme";
import AddTodo from "./components/AddTOdo";
import TodoItem1 from "./components/TodoItem1";
import Welcome from "./components/Welcome";
import { useState ,useReducer} from "react";

import TodoitemsContextProvider from "./store/TodoContext";

import "./App.css";




function App() {
  
  //const [todoitems,setTodoItems]=useState([]);
  
        /* 
         const handleNewItem=(itemNa ,itemDue)=>{
     console.log(`${itemNa} and ${itemDue}`);
     
     setTodoItems((currValue)=>{
       const newToitems=[...currValue , {
      task:itemNa,
      date:itemDue
     },];
     return newToitems;
     });
  }
  const handleDel=(itemNa)=>{
      console.log(`${itemNa} was dele`)
       const newAfterDel = todoitems.filter((it)=>
        it.task !== itemNa);
        setTodoItems(newAfterDel);
        };
        */
       

  
  
  return (
       <TodoitemsContextProvider>

    <center className="todo-container">
      <AppName />
      <AddTodo/>
      <Welcome></Welcome>
      <div className="items-container">
        <TodoItem1></TodoItem1>
        
      </div>
    </center>
    </TodoitemsContextProvider>
  );
}

export default App;