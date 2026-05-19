import "./globals.css";
import Link from "next/link";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><header className="p-4 border-b border-white/10"><nav className="max-w-6xl mx-auto flex gap-4"><Link href="/">Home</Link><Link href="/pricing">Pricing</Link><Link href="/dashboard">Dashboard</Link><Link href="/admin">Admin</Link></nav></header><main className="max-w-6xl mx-auto p-6">{children}</main></body></html>;
}
