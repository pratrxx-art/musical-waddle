export default function Home() {
  return <section className="space-y-6"><h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-300 to-violet-400 text-transparent bg-clip-text">FirebaseLink Pro</h1><p>Production-ready monetized URL shortener built on Firebase.</p><div className="grid md:grid-cols-3 gap-4">{["Analytics","Fraud Detection","Instant Payouts"].map(x=><div key={x} className="glass p-4">{x}</div>)}</div></section>;
}
