"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [area, setArea] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function sendLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          shouldCreateUser: true,
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: { full_name: fullName.trim(), area: area.trim() },
        },
      });
      if (error) throw error;
      setMessage("আপনার ইমেইলে একটি নিশ্চিতকরণ লিংক পাঠানো হয়েছে। ইনবক্স খুলে লিংকে চাপ দিন। প্রয়োজনে Spam ফোল্ডার দেখুন।");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "ইমেইল পাঠানো যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setBusy(false);
    }
  }

  return <main className="container" style={{ padding: "42px 0", maxWidth: 560 }}>
    <section className="panel">
      <h1 className="gold" style={{ fontSize: 28 }}>ইমেইল দিয়ে প্রবেশ</h1>
      <p className="muted">আপনার ইমেইলে পাঠানো নিশ্চিতকরণ লিংকে চাপ দিয়ে প্রবেশ করুন।</p>
      <form onSubmit={sendLink}>
        <label>পূর্ণ নাম<input className="field" value={fullName} onChange={e=>setFullName(e.target.value)} required maxLength={80}/></label>
        <label>গ্রাম / এলাকা<input className="field" value={area} onChange={e=>setArea(e.target.value)} required maxLength={100}/></label>
        <label>ইমেইল ঠিকানা<input className="field" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
        <button className="btn" type="submit" disabled={busy} style={{marginTop:20}}>{busy?"পাঠানো হচ্ছে...":"ইমেইল লিংক পাঠান"}</button>
      </form>
      {message && <p role="status" style={{marginTop:18}}>{message}</p>}
      <p className="muted" style={{fontSize:12,marginTop:22}}>নিশ্চিতকরণ লিংক কাউকে শেয়ার করবেন না।</p>
    </section>
  </main>;
}
