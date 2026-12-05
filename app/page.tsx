import Link from "next/link";

export default function HomePage() {
  return <main className="container" style={{ padding: "54px 0" }}>
    <section className="panel">
      <p className="gold">☪ Fajr Campaign</p>
      <h1 style={{ fontSize: 34, margin: "12px 0" }}>নামাজের অভ্যাস গড়ি, একসাথে এগিয়ে চলি</h1>
      <p className="muted">ফজর ও পাঁচ ওয়াক্ত নামাজের ব্যক্তিগত রিপোর্ট এবং কমিউনিটি ক্যাম্পেইন।</p>
      <div style={{ marginTop: 24 }}><Link className="btn" href="/login">ইমেইল দিয়ে প্রবেশ / নিবন্ধন</Link></div>
      <p className="muted" style={{ fontSize: 13, marginTop: 18 }}>এটি পরীক্ষামূলক সংস্করণ; প্রকাশের আগে নিরাপত্তা ও সব ফিচার পরীক্ষা করা হবে।</p>
    </section>
  </main>;
}
