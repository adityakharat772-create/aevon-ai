import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { agents } from "@/lib/agents";

const capabilities = [
  ["✦", "AI employees", "Specialized assistants for customer care, sales, marketing and operations."],
  ["⌘", "Repeatable workflows", "Turn recurring processes into clear, reviewable automation plans."],
  ["▥", "Business intelligence", "Summarize supplied information and turn it into practical next steps."],
  ["◇", "Human control", "Keep people in charge of decisions and external actions."],
];
export default async function Home() {
  const hasSupabaseConfig = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  if (hasSupabaseConfig) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data: membership } = await supabase.from("memberships").select("organization_id").eq("user_id", user.id).limit(1).maybeSingle();
      redirect(membership ? "/dashboard" : "/onboarding");
    }
  }
  return <main className="marketing-shell">
    <header className="marketing-nav">
      <Link className="brand" href="/"><Image src="/aevon-mark.svg" alt="" width={42} height={42}/><span>AEVON <em>AI</em></span></Link>
      <nav><a href="#platform">Platform</a><a href="#agents">AI team</a><a href="#how">How it works</a></nav>
      <div className="nav-actions"><Link className="text-link" href="/login">Log in</Link><Link className="btn" href="/signup">Get started <span>↗</span></Link></div>
    </header>
    <section className="marketing-hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse-dot"/> THE AI WORKFORCE FOR BUSINESS</div>
        <h1>Your business.<br/><span>Automated by AI.</span></h1>
        <p className="hero-lede">Give repetitive work to intelligent AI employees. Build better processes, move faster, and keep your team in control.</p>
        <div className="hero-buttons"><Link className="btn btn-large" href="/signup">Build your AI workspace <span>→</span></Link><a className="btn-ghost" href="#platform">Explore the platform <span>↓</span></a></div>
        <div className="hero-proof"><div className="proof-avatars"><b>A</b><b>↗</b><b>✦</b></div><span>One workspace. Many ways to work.</span></div>
      </div>
      <div className="hero-visual" aria-label="AEVON AI business automation dashboard preview">
        <div className="orb orb-one"/><div className="orb orb-two"/>
        <div className="dashboard-window">
          <div className="window-top"><div className="window-brand"><Image src="/aevon-mark.svg" alt="" width={25} height={25}/> AEVON <b>AI</b></div><div className="window-dots"><i/><i/><i/></div></div>
          <div className="window-body"><aside><span className="selected">◫ &nbsp; Overview</span><span>✦ &nbsp; AI employees</span><span>⌘ &nbsp; Workflows</span><span>▥ &nbsp; Insights</span><span>⚙ &nbsp; Settings</span></aside>
            <div className="window-main"><div className="welcome-line"><div><small>YOUR COMMAND CENTER</small><h3>Good things are in motion.</h3></div><span className="live-chip">● Workspace ready</span></div>
              <div className="mini-stats"><div><small>AI employees</small><b>06</b><em>Ready to assist</em></div><div><small>Workflows</small><b>∞</b><em>Built around you</em></div></div>
              <div className="activity-card"><div className="activity-head"><b>Meet your AI team</b><small>VIEW ALL ↗</small></div>{agents.slice(0,3).map(a=><div className="mini-agent" key={a.id}><span>{a.icon}</span><div><b>{a.name}</b><small>{a.category}</small></div><i>Available</i></div>)}</div>
            </div>
          </div>
        </div>
        <div className="floating-note"><span>✦</span><div><b>Human-in-the-loop</b><small>You stay in control</small></div><strong>✓</strong></div>
      </div>
    </section>
    <div className="trust-strip"><span>BUILT FOR THE WAY BUSINESS WORKS</span><i/> <b>Small teams</b><b>Growing companies</b><b>Enterprise operations</b><b>Service businesses</b></div>
    <section className="section" id="platform"><div className="section-heading"><div className="eyebrow">ONE PLATFORM, MORE POSSIBILITIES</div><h2>Less busywork.<br/><span>More meaningful work.</span></h2><p>AEVON AI brings capable assistants and thoughtful automation into one business workspace.</p></div>
      <div className="capability-grid">{capabilities.map(([icon,title,desc],i)=><article className="capability-card" key={title}><div className="cap-icon">{icon}</div><small>0{i+1} / PLATFORM</small><h3>{title}</h3><p>{desc}</p></article>)}</div>
    </section>
    <section className="section team-section" id="agents"><div className="section-heading split-heading"><div><div className="eyebrow">YOUR SPECIALIZED AI TEAM</div><h2>Meet your new<br/><span>digital coworkers.</span></h2></div><p>Start with an assistant. Expand into a coordinated AI workforce as your business grows.</p></div>
      <div className="agent-grid">{agents.map(a=><article className="agent-card" key={a.id}><div className="agent-icon">{a.icon}</div><div><h3>{a.name}</h3><small>{a.category}</small></div><p>{a.description}</p></article>)}</div>
    </section>
    <section className="how-section" id="how"><div className="how-copy"><div className="eyebrow">SIMPLE TO START. BUILT TO SCALE.</div><h2>Automation that<br/><span>works with your team.</span></h2><p>Choose the level of support that suits your business. Run your own AI workspace or request help designing your automations.</p><div className="how-options"><div><b>01</b><span><strong>Self-service</strong><small>Set up your workspace and use AI employees on your terms.</small></span></div><div><b>02</b><span><strong>Managed automation</strong><small>Work with our team on tailored automation projects.</small></span></div></div><Link className="btn btn-large" href="/signup">Start with AEVON AI →</Link></div><div className="brand-board"><Image src="/brand-presentation.png" alt="AEVON AI brand identity and product presentation" fill sizes="(max-width: 800px) 100vw, 48vw"/></div></section>
    <section className="final-cta"><div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div><h2>Make room for <span>what matters.</span></h2><p>Build a smarter way to run your business with AEVON AI.</p><Link className="btn btn-large" href="/signup">Create your workspace <span>→</span></Link></section>
    <footer className="marketing-footer"><Link className="brand" href="/"><Image src="/aevon-mark.svg" alt="" width={32} height={32}/> <span>AEVON <em>AI</em></span></Link><span>Automate. Innovate. Grow.</span><span>© {new Date().getFullYear()} AEVON AI</span></footer>
  </main>;
}
