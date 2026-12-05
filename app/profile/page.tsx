"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Profile = { full_name: string; area: string; avatar_path: string | null };
export default function ProfilePage() {
  const [email,setEmail]=useState("");
  const [profile,setProfile]=useState<Profile|null>(null);
  const [loading,setLoading]=useState(true);
  const [message,setMessage]=useState("");
  useEffect(()=>{ (async()=>{
    try {
      const supabase=createClient();
      const {data:{user},error}=await supabase.auth.getUser();
      if(error) throw error;
      if(!user){setLoading(false);return;}
      setEmail(user.email||"");
      const {data,error:profileError}=await supabase.from("profiles").select("full_name,area,avatar_path").eq("id",user.id).maybeSingle();
      if(profileError) throw profileError;
      setProfile(data);
    } catch(e) { setMessage(e instanceof Error?e.message:"প্রোফাইল লোড করা যায়নি।"); }
    finally { setLoading(false); }
  })(); },[]);
  async function logout(){
    const supabase=createClient(); const {error}=await supabase.auth.signOut();
    if(error){setMessage(error.message);return;} window.location.href="/";
  }
  return <main className="container" style={{padding:"36px 0",maxWidth:760}}>
    <h1 className="gold">আমার প্রোফাইল</h1><section className="panel">
      {loading?<p>লোড হচ্ছে...</p>:email?<><h2>{profile?.full_name||"নাম সেট করা হয়নি"}</h2><p className="muted">ইমেইল: {email}</p><p>এলাকা: {profile?.area||"—"}</p><button className="btn secondary" onClick={logout}>লগআউট</button></>:<><p className="muted">প্রোফাইল দেখতে আগে ইমেইল OTP দিয়ে প্রবেশ করুন।</p><Link className="btn" href="/login">প্রবেশ করুন</Link></>}
      {message&&<p role="status">{message}</p>}
    </section>
  </main>;
}
