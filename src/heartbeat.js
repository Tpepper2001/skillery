import { supabase } from "./supabaseClient"
let timeout
export const startHeartbeat = (userId)=>{
 const send=async()=>{await supabase.from("user_activity").upsert({user_id:userId,last_seen:new Date()})}
 const reset=()=>{clearTimeout(timeout);timeout=setTimeout(send,15000)}
 window.addEventListener("click",reset)
 window.addEventListener("keydown",reset)
 reset()
}