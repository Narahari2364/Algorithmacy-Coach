import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, CircleDot, GitBranch, Layers3 } from "lucide-react";
import { CaseProgress, CaseReveal, HeroOrbits, InteractivePipeline } from "@/components/case-interactions";
import { ConnectionExplorer } from "@/components/connection-explorer";
import { TriadDiagram } from "@/components/triad-diagram";
import { VariantTable } from "@/components/variant-table";
import { labLicense, labUrl } from "@/data/site";
import { edgesFromRules, mathFindings } from "@/lib/explain";
import { platformPhi } from "@/lib/phi";

export const metadata: Metadata = { title: "Case study", description: "How Algorithmacy Coach turns research into a one-minute check." };

export default function AboutPage() {
  const findings = mathFindings();
  const instagram = platformPhi("instagram");
  const email = platformPhi("email");
  return (
    <main className="case-study">
      <CaseProgress />
      <section className="case-hero">
        <div className="case-hero-copy"><p className="case-kicker"><span /> THE PROJECT / CASE STUDY</p><h1>Making the<br /><em>invisible</em> visible.</h1><p>What happens when an algorithm becomes part of the relationship? Algorithmacy Coach turns an abstract research question into something you can explore.</p><div className="case-actions"><Link className="case-primary" href="/coach">TRY THE COACH <ArrowUpRight size={16} /></Link><a className="case-secondary" href="#idea">EXPLORE THE IDEA <ArrowDownRight size={16} /></a></div></div>
        <HeroOrbits />
        <div className="case-meta"><span>GROK BOT BOSTON HACKATHON · OCT 2026</span><span>RESEARCH → INTERACTION</span></div>
      </section>

      <CaseReveal>
      <section className="case-section case-idea" id="idea"><div className="case-section-intro"><p className="case-kicker">01 / THE QUESTION</p><h2>A pipe, or<br /><em>a player?</em></h2><p>A message can pass through a system. But a platform can also respond to both sides and shape what happens next.</p></div><div className="case-comparison"><article><div className="case-card-top"><span>THE COMPARISON</span><span>01</span></div><h3>A simple pipe</h3><p>Email is modeled as a forward path from sender to recipient.</p><TriadDiagram labels={{ U: "You", A: "Server", C: "Recipient" }} core={email.major_complex} edges={edgesFromRules(email.rules)} /><span className="case-tag">DYADIC MODEL</span></article><article className="case-card-feature"><div className="case-card-top"><span>THE QUESTION</span><span>02</span></div><h3>An active player</h3><p>In the Instagram model, the ranker and both sides influence one another.</p><TriadDiagram labels={{ U: "You", A: "Ranker", C: "Audience" }} core={instagram.major_complex} edges={edgesFromRules(instagram.rules)} /><span className="case-tag">TRIADIC MODEL</span></article></div><p className="case-note">These diagrams show simplified three-party models, not measurements of the platforms themselves.</p></section>
      </CaseReveal>

      <CaseReveal>
      <ConnectionExplorer />
      </CaseReveal>

      <CaseReveal>
      <section className="case-section case-steps"><div className="case-section-intro"><p className="case-kicker">02 / THE EXPERIENCE</p><h2>Research you<br/><em>can interact with.</em></h2><p>Two readings bring the idea down to earth: one about the structure, and one about your habits.</p></div><div className="case-step-grid"><article><span>01</span><CircleDot/><h3>Choose a platform</h3><p>Start with Instagram, Uber, or email as a comparison.</p></article><article><span>02</span><Layers3/><h3>Answer six questions</h3><p>Reflect on how you discover, adapt and keep alternatives.</p></article><article><span>03</span><GitBranch/><h3>Explore your readings</h3><p>See a structural model and a prototype coach score, then change the conditions.</p></article></div></section>
      </CaseReveal>

      <CaseReveal>
      <section className="case-section case-findings"><div className="case-heading-row"><div><p className="case-kicker">03 / THE FINDINGS</p><h2>Small model.<br/><em>Surprising shifts.</em></h2></div><p>Precomputed results reveal how the tightest core changes under different assumptions.</p></div><div className="case-findings-grid">{findings.map((finding, index) => <article key={finding.id}><div className="case-card-top"><span>{finding.platformId.toUpperCase()} / MODEL FINDING</span><span>0{index + 1}</span></div><h3>{finding.title}</h3><p>{finding.line}</p><small>{finding.caveat}</small></article>)}</div></section>
      </CaseReveal>

      <CaseReveal>
      <section className="case-section case-build"><div className="case-section-intro"><p className="case-kicker">04 / UNDER THE HOOD</p><h2>Thoughtful<br/><em>by design.</em></h2><p>The expensive structural calculations happen offline. The experience looks up the results and scores answers in the browser.</p></div><InteractivePipeline /><p className="case-note">Pre-written tips are used in this demo. Answers are not stored.</p></section>
      </CaseReveal>

      <CaseReveal>
      <section className="case-section case-details"><div><p className="case-kicker">05 / GO DEEPER</p><h2>The details,<br/><em>when you want them.</em></h2><p>There’s more behind the model. Open a topic to explore it.</p></div><div className="case-accordions"><details><summary>The research behind the model <span>+</span></summary><div><p>Roger Hunt’s algorithmacy lab studies whether a worker, a mediating system, and a counterpart form an irreducible whole. The classifier uses exact integrated information Φ (IIT 4.0), computed with PyPhi, to distinguish model structures.</p><p>The underlying work reports model results and null findings and calls for real-world evidence. The lab is {labLicense} licensed. <a href={labUrl}>Explore algorithmacy-lab ↗</a></p></div></details><details><summary>See all twelve model variants <span>+</span></summary><div><p>Each platform has variants for adapting to the algorithm and keeping an alternative channel. Values come from the precomputed results file.</p><VariantTable /></div></details><details><summary>How the coach score works <span>+</span></summary><div><p>Six answers each score 0, 1 or 2. The total runs from 0 to 12: Passive is 0–4, Aware is 5–8, and Deliberate is 9–12. This is a prototype rubric, not a validated measure.</p></div></details><details><summary>Limitations & what comes next <span>+</span></summary><div><p>The platforms are simplified three-node binary models. Φ describes those models, not real-world platforms. It is precomputed; PyPhi does not run when you click. The public demo uses pre-written guidance and does not call Grok.</p><p>Possible next steps include voice input, custom models with a live PyPhi backend, and comparing the rubric with the lab’s survey instrument when fielded.</p></div></details><details><summary>Credits & project links <span>+</span></summary><div><p>Inspired by Roger Hunt’s research and built on algorithmacy-lab and PyPhi. Project collaborators: Narahari BN and Tanmay Desai. Built with Next.js, Tailwind, Grok and Vercel.</p><p><a href="https://github.com/Narahari2364/Algorithmacy-Coach">View project repository ↗</a></p></div></details></div></section>
      </CaseReveal>
      <section className="case-cta"><div><p className="case-kicker">YOUR TURN</p><h2>Look at your feed<br/><em>differently.</em></h2><p>One minute, six questions, a new perspective.</p></div><Link className="case-cta-button" href="/coach">TRY THE COACH <ArrowUpRight size={18}/></Link></section>
    </main>
  );
}
