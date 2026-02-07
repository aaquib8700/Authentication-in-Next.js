"use client"
import axios from "axios";
import { useEffect,useState } from "react";


export default function Profile(){

    const [profilePicture, setprofilePicture] = useState("")

    useEffect(()=>{
        axios.get("http://localhost:3000/api/profile",{
            headers:{
                authorization:localStorage.getItem("token")
            }
        }).then(res=>{
            setprofilePicture(res.data.avatarURL)
        })
    },[])

    return <div>
        {profilePicture}
    </div>
}