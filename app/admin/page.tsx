"use client";
import { FormEvent, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Campaign={id:string;title:string;description:string;reward:string|null;days_required:number;status:"draft"|"published"|"closed";created_at:string};
type Report={id:string;user_id:string;prayer:string;prayer_date:string;mosque_name:string;prayer_type:string;photo_path:string;photoUrl?:string|null};
export default function AdminPage(){
 const [checking,setChecking]=useState(true);
 const [allowed,setAllowed]=useState(false);
 const [message,setMessage]=useState("");
 const [campaigns,setCampaigns]=useState<Campaign[]>([]);
 const [reports,setReports]=useState<Report[]>([]);
 const [title,setTitle]=useState("");
 const [description,setDescription]=useState("");
 const [reward,setReward]=useState("");
 const [days,setDays]=useState("40");
 const [busy,setBusy]=useState(false);
 const supabase=createClient();

 async function loadData(){
  const [c,r]=await Promise.all([
   supabase.from("campaigns").select("id,title,description,reward,days_required,status,created_at").order("created_at",{ascending:false}).limit(50),
   supabase.from("prayer_reports").select("id,user_id,prayer,prayer_date,mosque_name,prayer_type,photo_path").order("created_at",{ascending:false}).limit(30)
  ]);
  if(c.error) throw c.error;
  if(r.error) throw r.error;
  setCampaigns((c.data||[]) as Campaign[]);
  const enriched=await Promise.all((r.data||[]).map(async (item)=>{
   const {data}=await supabase.storage.from("prayer-reports").createSignedUrl(item.photo_path,60);
   return {...item,photoUrl:data?.signedUrl||null} as Report;
  }));
  setReports(enriched);
 }
 useEffect(()=>{(async()=>{
  try{
   const {data:{user},error}=await supabase.auth.getUser();
   if(error) throw error;
   if(!user){setMessage("এই পেজ দেখতে আগে ইমেইল OTP দিয়ে প্রবেশ করুন।");return;}
   if(user.app_metadata?.role!=="admin"){setMessage("এই অ্যাকাউন্টে অ্যাডমিন অনুমতি নেই।");return;}
   setAllowed(true); await loadData();
  }catch(e){setMessage(e instanceof Error?e.message:"অ্যাডমিন তথ্য লোড করা যায়নি।");}
  finally{setChecking(false);}
 })();},[]);
 async function createCampaign(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setMessage("");
  try{
   const {error}=await supabase.from("campaigns").insert({title:title.trim(),description:description.trim(),reward:reward.trim()||null,days_required:Number(days),status:"draft"});
   if(error) throw error;
   setTitle("");setDescription("");setReward("");setDays("40");
   await loadData();setMessage("ক্যাম্পেইন Draft হিসেবে তৈরি হয়েছে। প্রকাশের আগে তথ্য যাচাই করুন।");
  }catch(e){setMessage(e instanceof Error?e.message:"ক্যাম্পেইন তৈরি করা যায়নি।");}
  finally{setBusy(false);}
 }
 async function changeStatus(id:string,status:Campaign["status"]){
  setBusy(true);setMessage("");
  try{const {error}=await supabase.from("campaigns").update({status}).eq("id",id);if(error)throw error;await loadData();setMessage("ক্যাম্পেইনের অবস্থা আপডেট হয়েছে।");}
  catch(e){setMessage(e instanceof Error?e.message:"আপডেট করা যায়নি।");}
  finally{setBusy(false);}
 }
 return <main className="container" style={{padding:"34px 0",maxWidth:1000}}>
  <h1 className="gold">অ্যাডমিন প্যানেল</h1>
  {checking?<p className="muted">অনুমতি যাচাই হচ্ছে...</p>:!allowed?<section className="panel"><p>{message}</p><p className="muted">অ্যাডমিন ভূমিকা কেবল Supabase Auth-এর app_metadata থেকে যাচাই করা হয়।</p></section>:<>
   <p className="muted">এখানে শুধু অনুমোদিত অ্যাডমিন ক্যাম্পেইন পরিচালনা ও ব্যক্তিগত রিপোর্ট পর্যালোচনা করতে পারবেন।</p>
   <section className="panel" style={{marginTop:18}}>
    <h2>নতুন ক্যাম্পেইন তৈরি</h2>
    <form onSubmit={createCampaign}>
     <label>ক্যাম্পেইনের শিরোনাম<input className="field" value={title} onChange={e=>setTitle(e.target.value)} required maxLength={120}/></label>
     <label>বিবরণ<textarea className="field" rows={3} value={description} onChange={e=>setDescription(e.target.value)} required maxLength={2000}/></label>
     <label>পুরস্কার (ঐচ্ছিক)<input className="field" value={reward} onChange={e=>setReward(e.target.value)} maxLength={200}/></label>
     <label>লক্ষ্য দিন<input className="field" type="number" min="1" max="365" value={days} onChange={e=>setDays(e.target.value)} required/></label>
     <button className="btn" type="submit" disabled={busy}>{busy?"অপেক্ষা করুন...":"Draft ক্যাম্পেইন তৈরি করুন"}</button>
    </form>
   </section>
   <section style={{marginTop:24}}>
    <h2 className="gold">ক্যাম্পেইন পরিচালনা</h2>
    <div className="grid">{campaigns.map(c=><article className="panel" key={c.id}>
     <h3>{c.title}</h3><p className="muted">{c.days_required} দিন · {c.reward||"পুরস্কার নির্ধারিত নয়"}</p><p>অবস্থা: {c.status}</p>
     <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
      {c.status!=="published"&&<button className="btn" disabled={busy} onClick={()=>changeStatus(c.id,"published")}>প্রকাশ করুন</button>}
      {c.status!=="closed"&&<button className="btn secondary" disabled={busy} onClick={()=>changeStatus(c.id,"closed")}>বন্ধ করুন</button>}
      {c.status!=="draft"&&<button className="btn secondary" disabled={busy} onClick={()=>changeStatus(c.id,"draft")}>Draft করুন</button>}
     </div>
    </article>)}</div>
    {!campaigns.length&&<p className="muted">এখনো কোনো ক্যাম্পেইন নেই।</p>}
   </section>
   <section style={{marginTop:28}}>
    <h2 className="gold">সাম্প্রতিক নামাজ রিপোর্ট</h2>
    <p className="muted">ছবির লিংক ৬০ সেকেন্ডের জন্য তৈরি হয়। রিপোর্টগুলো ব্যবহারকারীর নিজস্ব জমা দেওয়া তথ্য।</p>
    <div className="panel" style={{overflowX:"auto"}}>
     <table style={{width:"100%",borderCollapse:"collapse",fontSize:14}}>
      <thead><tr><th align="left">নামাজ / তারিখ</th><th align="left">মসজিদ</th><th align="left">ধরন</th><th align="left">রিপোর্ট ছবি</th></tr></thead>
      <tbody>{reports.map(r=><tr key={r.id} style={{borderTop:"1px solid #28513f"}}>
       <td style={{padding:"12px 6px"}}>{r.prayer}<br/><small className="muted">{r.prayer_date}</small></td>
       <td>{r.mosque_name}</td><td>{r.prayer_type}</td>
       <td>{r.photoUrl?<a className="gold" href={r.photoUrl} target="_blank" rel="noreferrer">ছবি দেখুন</a>:"ছবি পাওয়া যায়নি"}</td>
      </tr>)}</tbody>
     </table>
     {!reports.length&&<p className="muted">এখনো কোনো রিপোর্ট নেই।</p>}
    </div>
   </section>
  </>}
  {message&&<p role="status" className="muted" style={{marginTop:16}}>{message}</p>}
 </main>;
}
