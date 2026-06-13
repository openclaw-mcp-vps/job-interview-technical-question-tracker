export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Crowdsourced Interview Prep
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Real Technical Interview Questions,{" "}
          <span className="text-[#58a6ff]">From Real Interviews</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Browse actual questions asked at top tech companies by role and difficulty.
          Subscribe to unlock solution hints and submit your own questions.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Get Full Access — $9/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            ["2,400+", "Questions"],
            ["180+", "Companies"],
            ["40+", "Roles"],
          ].map(([num, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{num}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Sample Questions Preview */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <h2 className="text-xl font-semibold text-white mb-4 text-center">Sample Questions</h2>
        <div className="space-y-3">
          {[
            { company: "Google", role: "SWE", diff: "Hard", q: "Design a distributed rate limiter that works across multiple data centers." },
            { company: "Meta", role: "Backend", diff: "Medium", q: "Given a stream of integers, return the median after each insertion." },
            { company: "Stripe", role: "SWE", diff: "Medium", q: "How would you design an idempotent payment processing API?" },
          ].map(({ company, role, diff, q }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 flex flex-col sm:flex-row sm:items-start gap-3">
              <div className="flex gap-2 flex-shrink-0">
                <span className="bg-[#0d1117] border border-[#30363d] text-[#58a6ff] text-xs px-2 py-1 rounded font-mono">{company}</span>
                <span className="bg-[#0d1117] border border-[#30363d] text-[#8b949e] text-xs px-2 py-1 rounded font-mono">{role}</span>
                <span className={`text-xs px-2 py-1 rounded font-mono border ${
                  diff === "Hard" ? "border-red-800 text-red-400" : "border-yellow-800 text-yellow-400"
                }`}>{diff}</span>
              </div>
              <p className="text-sm text-[#c9d1d9]">{q}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <span className="text-[#8b949e] text-sm">🔒 Solutions and 2,400+ more questions require a subscription</span>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Access</div>
          <div className="text-5xl font-bold text-white mb-1">$9</div>
          <div className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlock all solution hints",
              "Submit your own questions",
              "Filter by company, role & difficulty",
              "New questions added weekly",
              "Early access to new features",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Start for $9/mo
          </a>
          <p className="text-xs text-[#8b949e] mt-3">Secure checkout via Lemon Squeezy</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Where do the questions come from?",
              a: "Questions are submitted by our community of job seekers who recently went through technical interviews. Each submission is reviewed before being published.",
            },
            {
              q: "Can I browse questions without subscribing?",
              a: "Yes! You can browse all question titles, companies, roles, and difficulty levels for free. A subscription unlocks solution hints and lets you submit your own questions.",
            },
            {
              q: "How do I cancel my subscription?",
              a: "You can cancel anytime from your Lemon Squeezy customer portal. You'll retain access until the end of your billing period.",
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} TechInterviewDB. All rights reserved.
      </footer>
    </main>
  );
}
