 "use client";
import { useEffect,useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
export default function Profile(){
 const [user,setUser]=useState<any>(null);const [profile,setProfile]=useState<any>(null);const [message,setMessage]=useState("");
 useEffect(()=>{(async()=>{try{const s=createClient();const {data}=await s.auth.getUser();setUser(data.user);if(data.user){const p=await s.from("profiles").select("full_name,area,avatar_path").eq("id",data.user.id).single();setProfile(p.data);}}catch(e:any){setMessage("Supabase কনফিগার করার পর প্রোফাইল দেখাবে।");}})();},[]);
 async function logout(){const s=createClient();await s.auth.signOut();window.location.href="/";}
 return <main className="container" style={{padding:"35px 0",maxWidth:760}}><h1 className="gold">আমার প্রোফাইল</h1><div className="panel">{user?<><h2>{profile?.full_name||"নাম সেট করা হয়নি"}</h2><p className="muted">{user.phone}</p><p>এলাকা: {profile?.area||"—"}</p><button className="btn secondary" onClick={logout}>লগআউট</button></>:<><p className="muted">প্রোফাইল দেখতে আগে OTP দিয়ে প্রবেশ করুন।</p><Link className="btn" href="/login">প্রবেশ করুন</Link></>}{message&&<p className="muted">{message}</p>}</div></main>;
}
