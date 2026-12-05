"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
type Entry={display_name:string;area:string;prayer_count:number};
export default function LeaderboardPage(){
 const [rows,setRows]=useState<Entry[]>([]);const [message,setMessage]=useState("লিডারবোর্ড লোড হচ্ছে...");
 useEffect(()=>{(async()=>{try{const s=createClient();const {data,error}=await s.from("daily_leaderboard").select("display_name,area,prayer_count").order("prayer_count",{ascending:false}).limit(50);if(error)throw error;setRows(data||[]);setMessage(data?.length?"":"আজকের কোনো রিপোর্ট এখনো নেই।");}catch(e){setMessage(e instanceof Error?e.message:"লিডারবোর্ড পাওয়া যায়নি।");}})();},[]);
 return <main className="container" style={{padding:"36px 0",maxWidth:850}}><h1 className="gold">আজকের লিডারবোর্ড</h1><p className="muted">এটি জমা দেওয়া রিপোর্টের সংখ্যা; নামাজের স্বাধীন যাচাই নয়।</p>{message&&<p className="muted">{message}</p>}<div className="panel">{rows.map((r,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",gap:12,padding:"12px 0",borderBottom:"1px solid #28513f"}}><span>{i+1}. {r.display_name} <small className="muted">({r.area})</small></span><strong className="gold">{r.prayer_count}</strong></div>)}</div></main>;
}
