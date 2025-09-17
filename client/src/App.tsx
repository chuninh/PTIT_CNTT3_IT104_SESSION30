import axios from "axios"
import { api_getAllUser } from "./apis"
import { useEffect, useState } from "react"

interface User{
  id:number,
  name:string,
  email:string,
  age:number
}

export default function App() {
  const [users,setUsers]=useState<User[]>([]);
  async function getAllUser() {
    const response = await axios.get(api_getAllUser);
    setUsers([...response.data]);
  }

  useEffect(()=>{
    getAllUser();
  },[])
  return (
    <div>
      <h1>API</h1>
      <p>danh sach user</p>
      <ul>
        {users.map((user:User,index:number)=>{
          return <li key={index} >{user.name}</li>
        })}
      </ul>
    </div>
  )
}
