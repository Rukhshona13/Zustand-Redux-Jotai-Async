import { useAtom } from "jotai"
import { addUsers, deleteUsers, editUsers, getUsers,  } from "./store/atom"
import { useState } from "react"


export default function App() {

const [open,setOpen]=useState(false)
const [openE,setOpenE]=useState(false)

const [users]=useAtom(getUsers)
const [,deleteUser]=useAtom(deleteUsers)
const [,addUser]=useAtom(addUsers)
const [,editUser]=useAtom(editUsers)



const [state,setState]=useState({id:null,job:"",avatar:""})


function addU(e){
  e.preventDefault()
  let obj={
    job:e.target["job"].value,
    avatar:e.target["avatar"].value
  }
  addUser(obj)
  setOpen(false)
  e.target.reset()
}



function editU(e){
  e.preventDefault()
  let obj={
    id:state.id,
    avatar:e.target["avatar"].value,
    job:e.target["job"].value
  }
  editUser(obj)
  setOpenE(false)
  e.target.reset()
  setState({id:null,job:"",avatar:""})

}


  return (
   <div>


    <dialog open={open}>
      <h1>Add Dialog</h1>
      <form  onSubmit={(e)=>addU(e)}>
<input type="text" name="avatar" placeholder="Avatar"/>
<input type="text" name="job" placeholder="Job" />
<button type="submit">Save</button>
<button onClick={()=>setOpen(false)} type="button">Cancel</button>
      </form>
    </dialog>



 <dialog open={openE}>
      <h1>Edit Dialog</h1>
      <form onSubmit={(e)=>editU(e)} >
<input type="text" name="avatar" placeholder="Avatar" defaultValue={state.avatar}/>
<input type="text" name="job" placeholder="Job" defaultValue={state.job} />
<button type="submit">Save</button>
<button onClick={()=>setOpenE(false)} type="button">Cancel</button>
      </form>
    </dialog>


<button onClick={()=>setOpen(true)}>+ Add</button>


    <div>
      {
        users?.map((user)=>(
          <div key={user.id}>
            <img src={user.avatar} alt="" />
            
 <h1>{user.job}</h1>
          
          <p>{user.status?"Active":"Inactive"}</p>
<button onClick={()=>deleteUser(user.id)}>Delete</button>
<button onClick={()=>{
  setOpenE(true)
  setState({id:user.id,job:user.job,avatar:user.avatar})
}}>Edit</button>
          </div>
        ))
      }
    </div>
   </div>
  )
}
