import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getUsers } from "./store/Redux"
import { useZustand } from "./store/Zustand"
import { useAtom } from "jotai"
import { getTitles } from "./store/atom"


export default function App() {


const {users1}=useSelector((state)=>state.redux)
const dispatch=useDispatch()



const [users3]=useAtom(getTitles)

const {users2,getJobs}=useZustand()

useEffect(()=>{
dispatch(getUsers())
getJobs()

},[])


const all=users1.map((user,index)=>({

...user,
...users2[index],
...users3[index]
 
}))

console.log(all)

  return (
    <div>
      <div>
        {
all.map((user)=>(
  <div key={user.id}>
  <img src={user.avatar} alt="" />
  <h3>{user.name}</h3>
  <p>{user.job}</p>
  <p>{user.title}</p>
  <p>{user.status?"Active":"Inactive"}</p>

<button>Delete</button>

  </div>

))
        }
      </div>
    </div>
  )
}
