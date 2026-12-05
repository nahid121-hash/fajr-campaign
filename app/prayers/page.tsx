"use client";
import { useState } from "react";
const five = ["ফজর","যোহর","আসর","মাগরিব","এশা"];
export default function PrayersPage(){
 const [mode,setMode]=useState<"fajr"|"five">("fajr");
 return <main className="container" style={{padding:"36px 0",maxWidth:900}}>
  <h1 className="gold">নামাজ ক্যাম্পেইন</h1>
  <p className="muted">নিজের নামাজের অভ্যাস ও জমা দেওয়া রিপোর্টের অগ্রগতি দেখুন।</p>
  <div className="panel" style={{display:"flex",gap:10,flexWrap:"wrap",margin:"20px 0"}}>
   <button className={mode==="fajr"?"btn":"btn secondary"} onClick={()=>setMode("fajr")}>ফজর ক্যাম্পেইন</button>
   <button className={mode==="five"?"btn":"btn secondary"} onClick={()=>setMode("five")}>পাঁচ ওয়াক্ত ক্যাম্পেইন</button>
  </div>
  {mode==="fajr"?<section className="panel"><h2>ফজর ক্যাম্পেইন</h2><p>এখানে শুধু ফজরের রিপোর্ট ও অগ্রগতি দেখানো হবে।</p><p className="muted">রিপোর্ট জমা দেওয়ার সময়সীমা এবং এলাকার নামাজের সময় সার্ভার থেকে যাচাই যুক্ত না হওয়া পর্যন্ত রিপোর্ট জমা সাময়িকভাবে বন্ধ রাখা হয়েছে।</p></section>:<section className="panel"><h2>পাঁচ ওয়াক্ত ক্যাম্পেইন</h2><div className="grid">{five.map(p=><article key={p} className="panel"><h3>{p}</h3><p className="muted">এই নামাজের রিপোর্ট ও অগ্রগতি আলাদাভাবে দেখানো হবে।</p></article>)}</div><p className="muted" style={{marginTop:16}}>এলাকাভিত্তিক সময় যাচাই এবং নিরাপদ রিপোর্ট আপলোড যুক্ত না হওয়া পর্যন্ত রিপোর্ট জমা সাময়িকভাবে বন্ধ।</p></section>}
  <p className="muted" style={{fontSize:13,marginTop:18}}>গুরুত্বপূর্ণ: রিপোর্ট ব্যবহারকারীর নিজের দেওয়া তথ্য; ছবি বা রিপোর্ট নামাজের স্বাধীন প্রমাণ নয়।</p>
 </main>;
}
