import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addUser, completed, deleteUser, editUser, getUsers } from "./store/Redux"


export default function App() {
const {value}=useSelector((state)=>state.redux)
const dispatch=useDispatch()

const [open,setOpen]=useState(false)
const [openE,setOpenE]=useState(false)

const [state,setState]=useState({id:null,name:"",description:""})


useEffect(()=>{
  dispatch(getUsers())
},[])



function addF(e){
  e.preventDefault()
  const formData=new FormData()
  formData.append("Name",e.target["name"].value)
  formData.append("Description",e.target["description"].value)
  formData.append("Images",e.target["file"].files[0])
  dispatch(addUser(formData))
setOpen(false)
e.target.reset()
}


function editU(e){
  e.preventDefault()
  let obj={
    id:state.id,
    name:e.target["name"].value,
    description:e.target["description"].value
  }
  dispatch( editUser(obj))
 setOpenE(false)
 e.target.reset()
 setState({id:null,name:"",description:""})
}


  return (
    <div>

      <dialog open={open}>
        <h1>Add Dialog</h1>
        <form onSubmit={(e)=>addF(e)}>
          <input type="file" multiple name="file" />
          <input type="text"  name="name" placeholder="Name" />
          <input type="text"  name="description" placeholder="Description" />
<button type="submit">Save</button>
<button onClick={()=>setOpen(false)} type="button">Cancel</button>

        </form>
      </dialog>



<dialog open={openE}>
        <h1>Edit Dialog</h1>
        <form onSubmit={(e)=>editU(e)}>
          <input type="text"  name="name" placeholder="Name" defaultValue={state.name}/>
          <input type="text"  name="description" placeholder="Description" defaultValue={state.description}/>
<button type="submit">Save</button>
<button onClick={()=>setOpenE(false)} type="button">Cancel</button>

        </form>
      </dialog>


<button onClick={()=>setOpen(true)}>+ Add</button>

      <div>
        {
          value.map((user)=>(
            <div key={user.id}>
<img src={`https://to-dos-api.softclub.tj/images/${user.images[0].imageName}`} alt="" />
<h1>{user.name}</h1>
<p>{user.description}</p>
<input onChange={()=>dispatch(completed(user.id))} type="checkbox" checked={user.isCompleted?"checked":""} />
<p>{user.isCompleted?"Active":"Inactive"}</p>


<button onClick={()=>dispatch(deleteUser(user.id))}>Delete</button>
<button onClick={()=>{
  setOpenE(true)
  setState({id:user.id,name:user.name,description:user.description})
}}>Edit</button>

            </div>
          ))
        }
      </div>
    </div>
  )
}
