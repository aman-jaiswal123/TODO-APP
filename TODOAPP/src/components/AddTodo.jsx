import { useState,useRef } from "react";
import { MdLibraryAdd } from "react-icons/md";
import {useContext } from "react";
import { TodoitemsContext } from "../store/TodoContext";

function AddTodo() {

     const {handleNewItem}= useContext(TodoitemsContext);
     
     const todoNameEle=useRef();
     const todoDateEle=useRef();


    
     
    const handleDataChange=(event)=>{
      event.preventDefault();
      const todoName=todoNameEle.current.value;
      const todoDue=todoDateEle.current.value;
      todoNameEle.current.value="";
      todoDateEle.current.value="";
       handleNewItem(todoName,todoDue);
       
    };

  



  return (
    <div class="container text-center">
      <form  class="row kg-row"onSubmit={handleDataChange} >
        <div class="col-6">
          <input type="text" placeholder="Enter Todo Here"
          ref={todoNameEle}
            />
        </div>
        <div class="col-4">
          <input type="date"
          ref={todoDateEle}
          
          />
        </div>
        <div class="col-2">
          <button type="submit" class="btn btn-success kg-button"
          >
            <MdLibraryAdd />

          </button>
        </div>
      </form>
    </div>
  );

};
export default AddTodo;