import { MdDelete } from "react-icons/md";


function Todo({tas,dat,delButton}){
return(
    
   
         <div class="container">
            <div class="row kg-row">
        <div class="col-6">{tas}</div>
        <div class="col-4">{dat}</div>
        <div class="col-2">
          <button type="button" class="btn btn-danger kg-button" 
          onClick={()=>{delButton(tas)}}>
            <MdDelete />

          </button>
        </div>
      </div>
         </div>
        
    

    
)
}
export default Todo;



