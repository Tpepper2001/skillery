import React,{useState} from "react"
import {supabase} from "../supabaseClient"

export default function Admin(){
 const [title,setTitle]=useState("")
 const [desc,setDesc]=useState("")

 const upload=async()=>{
  await supabase.from("courses").insert({title,description:desc})
  alert("Course added")
 }

 return(
  <div style={styles.container}>
   <h2>Admin Panel</h2>
   <input placeholder="Course Title" onChange={e=>setTitle(e.target.value)} style={styles.input}/>
   <textarea placeholder="Description" onChange={e=>setDesc(e.target.value)} style={styles.input}/>
   <button onClick={upload} style={styles.btn}>Upload Course</button>
  </div>
 )
}

const styles={
 container:{padding:20,fontFamily:"sans-serif"},
 input:{display:"block",marginBottom:10,padding:10,width:"100%"},
 btn:{padding:10,background:"#2563eb",color:"#fff",border:"none"}
}
