import { useEffect, useState } from "react"
import { useData } from "./store/Zustand"


export default function App() {

const {users,getUsers,deleteUser,addUser,editUser,completed}=useData()
const [open,setOpen]=useState(false)
const [openE,setOpenE]=useState(false)
const [state,setState]=useState({id:null,name:"",description:""})

useEffect(()=>{
getUsers()
},[])



function editF(e){
  e.preventDefault()
  let obj={
    id:state.id,
    name:e.target["name"].value,
    description:e.target["description"].value,
  }
  editUser(obj)
  setOpenE(false)
  setState({id:null,name:"",description:""})
  e.target.reset()
}

function addF(e){
  e.preventDefault()
  const formData=new FormData()
  formData.append("Name",e.target["name"].value)
  formData.append("Description",e.target["description"].value)
  formData.append("Images",e.target["file"].files[0])
  addUser(formData)
  setOpen(false)
  e.target.reset()
}


  return (
    <div>


<dialog open={open}>
  <h1>Add Dialog</h1>
  <form onSubmit={(e)=>addF(e)}>
    <input type="file" name="file" multiple />
    <input type="text" name="name" placeholder="Name" />
    <input type="text" name="description" placeholder="Description" />
    <button type="submit">Save</button>
    <button onClick={()=>setOpen(false)} type="button">Cancel</button>
  </form>
</dialog>

<dialog open={openE}>
  <h1>Edit Dialog</h1>
  <form onSubmit={(e)=>editF(e)}>
    <input type="text" name="name"  defaultValue={state.name}/>
    <input type="text" name="description" defaultValue={state.description}/>
    <button type="submit">Save</button>
    <button onClick={()=>setOpenE(false)} type="button">Cancel</button>
  </form>
</dialog>

<button onClick={()=>setOpen(true)}>+ Add</button>
<div>
  {
    users.map((user)=>(
      <div key={user.id}>
<img src={`https://to-dos-api.softclub.tj/images/${user.images[0].imageName}`} alt="" />
<h1>{user.name}</h1>
<p>{user.description}</p>
<input onChange={()=>completed(user.id)} type="checkbox" checked={user.isCompleted} />
<p>{user.isCompleted?"Active":"Inactive"}</p>
<button onClick={()=>deleteUser(user.id)}>Delete</button>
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
