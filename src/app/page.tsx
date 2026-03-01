import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">ScamShield Jobs</span>
        <Link href="/auth" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop falling for \'ai training\' scams that demand upfront equipm</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Remote job seekers aged 22-35 applying to AI training, data labeling, virtual assistant, and data entry positions, particularly in developing economies and entry-level US markets. who protecting limited savings from job scams</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Remote job seekers aged 22-35 applying to AI training, data labeling, virtual assistant, and data entry positions, particularly in developing economies and entry-level US markets.</p>
        <Link href="/auth" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: Falling for \'AI training\' scams that demand upfront equipment payments</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Real-time job post analyzer: Server scrapes listing URLs, extracts text content, and runs NLP classification against known scam patterns (upfront payment language, vague AI tasks, unrealistic pay)</h3><p className="text-slate-400 text-sm">Streamline your workflow with real-time job post analyzer: server scrapes listing urls, extracts text content, and runs nlp classification against known scam patterns (upfront payment language, vague ai tasks, unrealistic pay).</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Domain reputation engine: Cross-references company domains against crowdsourced scam database + WHOIS age check + SSL certificate validation to generate trust scores</h3><p className="text-slate-400 text-sm">Streamline your workflow with domain reputation engine: cross-references company domains against crowdsourced scam database + whois age check + ssl certificate validation to generate trust scores.</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Payment proof verification workflow: Users upload payment screenshots/receipts, server queues for community moderation or AI OCR verification, maintains verified payment history per company</h3><p className="text-slate-400 text-sm">Streamline your workflow with payment proof verification workflow: users upload payment screenshots/receipts, server queues for community moderation or ai ocr verification, maintains verified payment history per company.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">ScamShield Jobs</h2><p className="text-slate-300 mb-6">AI-powered job scam detector that analyzes remote listings in real-time, verifies company legitimacy, and crowdsources p</p></div></section>
    </main>
  );
}
