"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
type Campaign = { id:string; title:string; description:string; reward:string|null; days_required:number; start_date:string|null; end_date:string|null };
export default function CampaignsPage(){
 const [items,setItems]=useState<Campaign[]>([]); const [message,setMessage]=useState("ক্যাম্পেইন লোড হচ্ছে...");
 useEffect(()=>{(async()=>{try{const s=createClient();const {data,error}=await s.from("campaigns").select("id,title,description,reward,days_required,start_date,end_date").eq("status","published").order("created_at",{ascending:false});if(error)throw error;setItems(data||[]);setMessage(data?.length?"":"এখনো কোনো প্রকাশিত ক্যাম্পেইন নেই।");}catch(e){setMessage(e instanceof Error?e.message:"ক্যাম্পেইন লোড করা যায়নি।");}})();},[]);
 return <main className="container" style={{padding:"36px 0"}}><h1 className="gold">ক্যাম্পেইন</h1><p className="muted">অ্যাডমিন প্রকাশিত ক্যাম্পেইনগুলো এখানে দেখা যাবে।</p>{message&&<p className="muted">{message}</p>}<div className="grid">{items.map(c=><article className="panel" key={c.id}><h2>{c.title}</h2><p>{c.description}</p><p>লক্ষ্য: {c.days_required} দিন</p>{c.reward&&<p className="gold">পুরস্কার: {c.reward}</p>}<p className="muted">{c.start_date||"তারিখ নির্ধারিত নয়"} — {c.end_date||"তারিখ নির্ধারিত নয়"}</p></article>)}</div></main>;
}
