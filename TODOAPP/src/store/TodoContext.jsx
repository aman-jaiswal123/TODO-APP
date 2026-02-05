import { createContext , useReducer} from "react";

export const TodoitemsContext = createContext(
   {
     todoitems:[],   /* for autotype  */
      handleDel:()=>{},
      handleNewItem:()=>{},
   }
);

const todoItemReducer=(crrToDoItems , action)=>{
  let newToitems=crrToDoItems;
   if(action.type==="NEW-ITEM"){
      newToitems=[...crrToDoItems , {
      task:action.payload.itemNa,
      date:action.payload.itemDue
     },];
   }
   else if(action.type==="DEL-ITEM"){
       newToitems=crrToDoItems.filter((it)=>
        it.task !== action.payload.itemNa);
   }
   return newToitems;
};

const TodoitemsContextProvider=({children})=>{
   const [todoitems ,dispatchTodoItems]=useReducer(todoItemReducer,[]);

  const handleNewItem=(itemNa ,itemDue)=>{
     const newItemAction ={
      type:"NEW-ITEM",
      payload:{
        itemNa, 
        itemDue,
      }
     };
     dispatchTodoItems(newItemAction);
     //
    
  };
  const handleDel=(itemNa)=>{
     
        const deleteItemAction ={
      type:"DEL-ITEM",
      payload:{
        itemNa:itemNa, 
        
      }
     };
     dispatchTodoItems(deleteItemAction);   

   };
   return(
       <TodoitemsContext.Provider
     value={{
       todoitems,
       handleDel,
      handleNewItem,
      
     }   
    }>
      {children}
    </TodoitemsContext.Provider>
   )
};
export default TodoitemsContextProvider;