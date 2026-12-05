import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "ফজর ক্যাম্পেইন | Fajr Campaign",
  description: "নামাজের অভ্যাস গড়তে ব্যক্তিগত ট্র্যাকিং ও কমিউনিটি ক্যাম্পেইন",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="bn"><body>
    <header style={{ borderBottom: "1px solid #244638", background: "#081e18", position: "sticky", top: 0, zIndex: 20 }}>
      <div className="container" style={{ padding: "14px 0", display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" className="gold" style={{ fontWeight: 800, fontSize: 19, whiteSpace: "nowrap" }}>☪ Fajr Campaign</Link>
        <nav className="nav">
          <Link href="/">হোম</Link><Link href="/prayers">নামাজ</Link><Link href="/campaigns">ক্যাম্পেইন</Link>
          <Link href="/leaderboard">লিডারবোর্ড</Link><Link href="/profile">প্রোফাইল</Link><Link href="/contact">অ্যাডমিন যোগাযোগ</Link><Link href="/admin">অ্যাডমিন</Link>
        </nav>
      </div>
    </header>
    {children}
    <footer className="container muted" style={{ padding: "30px 0", fontSize: 12 }}>
      © {new Date().getFullYear()} Fajr Campaign · রিপোর্ট ব্যবহারকারীর নিজস্ব জমা দেওয়া তথ্য; এটি নামাজের স্বাধীন যাচাই নয়।
    </footer>
  </body></html>;
}
