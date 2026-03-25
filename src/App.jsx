import React,{useEffect,useState} from "react"
import {supabase} from "./supabaseClient"
import {startHeartbeat} from "./heartbeat"
import Admin from "./admin/Admin"

export default function App(){
 const [user,setUser]=useState(null)
 const [email,setEmail]=useState("")
 const [admin,setAdmin]=useState(false)

 useEffect(()=>{
  supabase.auth.getUser().then(({data})=>setUser(data.user))
  supabase.auth.onAuthStateChange((_e,session)=>setUser(session?.user||null))
 },[])

 const login=async()=>{await supabase.auth.signInWithOtp({email})}

 if(!user){
  return(
   <div style={styles.center}>
    <h2 style={styles.title}>Skillery</h2>
    <input placeholder="Email" onChange={e=>setEmail(e.target.value)} style={styles.input}/>
    <button onClick={login} style={styles.btn}>Login</button>
   </div>
  )
 }

 startHeartbeat(user.id)

 if(admin) return <Admin/>

 return(
  <div style={styles.container}>
   <h1 style={styles.title}>Welcome to Skillery</h1>
   <button style={styles.btn} onClick={()=>setAdmin(true)}>Admin Panel</button>
  </div>
 )
}

const styles={
 container:{padding:20,fontFamily:"sans-serif",background:"linear-gradient(135deg,#4f46e5,#06b6d4)",minHeight:"100vh",color:"#fff"},
 center:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100vh",background:"#0f172a",color:"#fff"},
 title:{fontSize:28,marginBottom:20},
 input:{padding:10,borderRadius:8,border:"none",marginBottom:10},
 btn:{padding:10,borderRadius:8,background:"#22c55e",color:"#fff",border:"none",cursor:"pointer"}
}
