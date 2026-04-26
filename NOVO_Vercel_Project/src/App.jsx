import React,{useState} from 'react'
export default function App(){
const [screen,setScreen]=useState('login');
return <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'linear-gradient(135deg,#18181b,#3f3f46,#09090b)',color:'white',fontFamily:'Arial'}}>
{screen==='login'?<div style={{padding:24,borderRadius:24,background:'rgba(255,255,255,.08)',width:360}}>
<h1>NOVO</h1><p>Secure QR Entry System</p>
<button onClick={()=>setScreen('app')} style={{width:'100%',padding:12,borderRadius:12}}>Enter NOVO</button>
</div>:<div style={{padding:24,borderRadius:24,background:'rgba(255,255,255,.08)',width:700}}>
<h2>NOVO Dashboard</h2><p>NOVO#1024</p><div>Chats • Calls • Friends • Media</div></div>}
</div>}
