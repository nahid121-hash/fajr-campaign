"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [area, setArea] = useState("");
  const [token, setToken] = useState("");
  const [step, setStep] = useState<"details" | "verify">("details");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function sendCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { shouldCreateUser: true, data: { full_name: fullName.trim(), area: area.trim() } },
      });
      if (error) throw error;
      setStep("verify");
      setMessage("আপনার ইমেইলে ৬ সংখ্যার OTP পাঠানো হয়েছে। ইনবক্স ও Spam ফোল্ডার দেখুন।");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "OTP পাঠানো যায়নি। আবার চেষ্টা করুন।");
    } finally { setBusy(false); }
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.verifyOtp({ email: email.trim(), token: token.trim(), type: "email" });
      if (error) throw error;
      if (data.user) {
        const { error: profileError } = await supabase.from("profiles").upsert({
          id: data.user.id,
          full_name: fullName.trim() || String(data.user.user_metadata?.full_name || ""),
          area: area.trim() || String(data.user.user_metadata?.area || ""),
        });
        if (profileError) throw profileError;
      }
      router.replace("/profile"); router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "OTP যাচাই করা যায়নি।");
    } finally { setBusy(false); }
  }

  return <main className="container" style={{ padding: "42px 0", maxWidth: 560 }}>
    <section className="panel">
      <h1 className="gold" style={{ fontSize: 28 }}>ইমেইল OTP দিয়ে প্রবেশ</h1>
      <p className="muted">ফোন SMS নয়—আপনার ইমেইলে পাঠানো কোড ব্যবহার করুন।</p>
      {step === "details" ? <form onSubmit={sendCode}>
        <label>পূর্ণ নাম<input className="field" value={fullName} onChange={e=>setFullName(e.target.value)} required maxLength={80}/></label>
        <label>গ্রাম / এলাকা<input className="field" value={area} onChange={e=>setArea(e.target.value)} required maxLength={100}/></label>
        <label>ইমেইল ঠিকানা<input className="field" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
        <button className="btn" type="submit" disabled={busy} style={{marginTop:20}}>{busy?"পাঠানো হচ্ছে...":"ইমেইলে OTP পাঠান"}</button>
      </form> : <form onSubmit={verifyCode}>
        <p className="muted">কোড পাঠানো হয়েছে: {email}</p>
        <label>৬ সংখ্যার OTP<input className="field" inputMode="numeric" autoComplete="one-time-code" value={token} onChange={e=>setToken(e.target.value.replace(/\D/g,"").slice(0,6))} required minLength={6} maxLength={6}/></label>
        <button className="btn" type="submit" disabled={busy || token.length!==6} style={{marginTop:20}}>{busy?"যাচাই হচ্ছে...":"OTP যাচাই করুন"}</button>
        <button type="button" className="btn" disabled={busy} onClick={()=>{setStep("details");setToken("");setMessage("");}} style={{marginTop:12,marginLeft:10}}>ইমেইল পরিবর্তন</button>
      </form>}
      {message && <p role="status" style={{marginTop:18}}>{message}</p>}
      <p className="muted" style={{fontSize:12,marginTop:22}}>OTP কাউকে শেয়ার করবেন না।</p>
    </section>
  </main>;
}
