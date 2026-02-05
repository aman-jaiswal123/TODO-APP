import {useContext } from "react";
import { TodoitemsContext } from "../store/TodoContext";
function Welcome(){
    const {todoitems}= useContext(TodoitemsContext);
    return(
        <>
        {todoitems.length === 0 && <h1>Wow! your all tasks are completed</h1>}
        </>
    )
}
export default Welcome