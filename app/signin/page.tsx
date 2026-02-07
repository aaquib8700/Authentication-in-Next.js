"use client"
import axios from "axios"



export default function(){
    return <div>
        Sign In page <br />
        <input type="text" />
        <input type="text" />
        <button onClick={async()=>{
            const res=await axios.post("http://localhost:3000/api/signin",{
                username:"Asasd",
                password:"123123"
            })
            localStorage.setItem("token",res.data.token)
        }}>Sign in</button>
    </div>
}