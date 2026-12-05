import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ফজর ক্যাম্পেইন | Fajr Campaign",
  description: "নামাজের অভ্যাস গড়তে ব্যক্তিগত ট্র্যাকিং ও কমিউনিটি ক্যাম্পেইন",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="bn"><body>
    <header style={{ borderBottom: "1px solid #244638", background: "#081e18" }}>
      <div className="container" style={{ padding: "14px 0" }}>
        <a href="/" className="gold" style={{ fontWeight: 800, fontSize: 20 }}>☪ Fajr Campaign</a>
      </div>
    </header>
    {children}
    <footer className="container muted" style={{ padding: "30px 0", fontSize: 12 }}>
      © {new Date().getFullYear()} Fajr Campaign · রিপোর্ট ব্যবহারকারীর নিজস্ব জমা দেওয়া তথ্য।
    </footer>
  </body></html>;
}
