import Link from "next/link";

const sources = [
  {
    title: "California Governor — New laws taking effect in 2026",
    url: "https://www.gov.ca.gov/2025/12/31/new-in-2026-california-laws-taking-effect-in-the-new-year/",
    note: "Official summary of AB 489, AB 621, SB 53 and SB 243.",
  },
  {
    title: "California Governor — Child safety, AI and social media laws",
    url: "https://www.gov.ca.gov/2026/09/10/governor-newsom-signs-the-strongest-child-safety-chatbot-and-social-media-laws-in-the-nation/",
    note: "Official overview of California's 2026 child-safety and platform legislation, SB 813 and AB 1405.",
  },
  {
    title: "California Governor — AI framework update, September 30, 2026",
    url: "https://www.gov.ca.gov/2026/09/30/californias-nation-leading-ai-framework-just-got-stronger-governor-newsom-signs-more-first-in-the-nation-worker-protections-and-more/",
    note: "Official description of independent verification organizations and the state's AI policy direction.",
  },
  {
    title: "California Lawyers Association — 2026 AI and privacy bill status",
    url: "https://calawyers.org/privacy-law/2026-status-update-on-california-ai-privacy-and-other-technology-related-bills/",
    note: "Bill-by-bill legal status review, including signed, vetoed and failed measures.",
  },
  {
    title: "California Legislature — SB 1000 bill status",
    url: "https://calmatters.digitaldemocracy.org/bills/ca_202520260sb1000",
    note: "Legislative history and summary of the 2026 amendments to the California AI Transparency Act.",
  },
];

const topics = [
  {
    heading: "Frontier AI: SB 53",
    status: "Enacted in 2025; effective January 1, 2026",
    body: "The Transparency in Frontier Artificial Intelligence Act establishes duties for covered frontier AI developers. Depending on the developer and statutory thresholds, requirements include publishing a frontier AI framework, issuing transparency reports, reporting specified critical safety incidents, and protecting employees who disclose serious risks. Do not assume every AI developer is covered.",
    practice: "Map the organization’s role and statutory thresholds first. Then identify the required framework, evidence owner, review cadence, incident escalation path and whistleblower protections.",
  },
  {
    heading: "AI companion chatbots: SB 243",
    status: "Enacted in 2025; effective January 1, 2026",
    body: "SB 243 creates requirements for covered companion chatbot operators, including disclosures and protocols addressing certain self-harm and suicidal-ideation risks, with additional protections involving minors. Applicability depends on the statutory definitions and exceptions.",
    practice: "Inventory chatbot use cases, determine whether a product meets the companion-chatbot definition, document age-related controls, escalation design, incident handling and evidence that safeguards operate as intended.",
  },
  {
    heading: "AI impersonation and generated sexual content: AB 489 and AB 621",
    status: "Enacted in 2025; effective January 1, 2026",
    body: "AB 489 addresses AI systems representing themselves as licensed professionals. AB 621 strengthens protections relating to AI-generated sexually explicit content and digital exploitation. These are targeted laws, not a general prohibition on AI chatbots or synthetic media.",
    practice: "Review product identity and disclosure language, regulated-professional claims, content-generation safeguards, abuse reporting, takedown workflows and escalation ownership.",
  },
  {
    heading: "Training-data transparency: AB 2013",
    status: "Enacted in 2024; documentation duty applies from January 1, 2026",
    body: "AB 2013 requires covered generative AI developers to publish high-level documentation about datasets used to train covered systems, including sources or owners and how the datasets support the system’s intended purpose. Check the statute’s scope and exceptions before applying it to a particular system.",
    practice: "Maintain dataset inventories, source/owner records, purpose mapping, version history and a release process that updates public documentation when required.",
  },
  {
    heading: "AI-generated content transparency: SB 942, as amended by SB 1000",
    status: "2026 amendments; consult operative dates and current statutory text",
    body: "California's AI Transparency Act addresses provenance disclosures and tools for identifying or verifying AI-generated content. SB 1000 changed elements of the existing framework, including the covered-provider definition and disclosure-verification approach. Do not rely on older summaries of SB 942 without checking the amendments.",
    practice: "Identify whether the organization is a covered provider, distinguish generated from altered content, map manifest and latent disclosures, and validate detection or verification tooling against the current law.",
  },
  {
    heading: "Independent AI verification and auditors: SB 813 and AB 1405",
    status: "Enacted September 2026; implementation is still being built",
    body: "SB 813 directs the Government Operations Agency to develop designation procedures and criteria for independent verification organizations, with specified agency actions due by January 1, 2028. AB 1405 establishes a state framework for AI auditor registration and standards. Distinguish enacted statutory frameworks from agency implementation and actual registration availability. These measures do not mean every internal AI review is automatically a regulated audit.",
    practice: "Separate internal control testing, independent verification and statutory audit obligations. Assess auditor competence and independence, preserve workpapers and evidence, define scope and criteria, and document conflicts of interest.",
  },
  {
    heading: "Customer-service chatbot disclosure: AB 1609",
    status: "Reported effective January 1, 2027; verify chaptered text and thresholds",
    body: "A 2026 legal analysis reports that AB 1609 requires covered large businesses’ customer-service chatbots to disclose that they are not human and offer access to a human agent. Applicability depends on the chaptered text, business-size threshold, covered service and exceptions. Do not generalize this to every AI voice agent or every business.",
    practice: "Inventory customer-service chatbot touchpoints, determine whether the business and service are covered, test the disclosure and human-agent route, and retain versioned evidence of the user journey.",
  },
  {
    heading: "Social media and minors: SB 976 and 2026 child-safety measures",
    status: "Multiple laws and legal developments; check current enforceability",
    body: "California has pursued restrictions on certain addictive platform features for minors, age-related safeguards and protections for children online. This is not a blanket ban on social media or a universal ban on minors using platforms. Court challenges and implementation details matter; distinguish enacted text from provisions currently enforceable.",
    practice: "For a platform, map age-assurance signals, parental-consent requirements where applicable, feed and notification design, default settings, data minimization, risk assessments and the status of any injunction or court order.",
  },
];

export default function CaliforniaAIGovernancePage() {
  return (
    <main className="mx-auto min-h-dvh max-w-4xl px-5 py-10 sm:px-8">
      <nav className="mb-8 text-sm text-muted-foreground">
        <Link href="/" className="underline underline-offset-4">AI Governance Practice</Link>
        <span aria-hidden="true"> / </span>
        California law briefing
      </nav>

      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong">
          Jurisdiction briefing · United States · California
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">
          California AI governance and online safety
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          A practical map of selected California laws affecting frontier AI,
          chatbots, synthetic content, training-data transparency, independent
          verification and children’s online safety.
        </p>
        <p className="mt-4 rounded-xl border border-border bg-card p-4 text-sm leading-relaxed">
          <strong>Reviewed for this briefing: January 1, 2027.</strong> This is
          an educational overview, not legal advice. Applicability depends on
          statutory definitions, thresholds, exceptions, regulations and
          current court orders. Always verify the operative text before making
          a compliance decision.
        </p>
        <p className="mt-4 text-sm"><Link href="/2027-us-ai-regulatory-watch.html" className="font-semibold underline underline-offset-4">Open the wider 2027 U.S. AI law watch, including healthcare payer and synthetic-media laws →</Link></p>
      </header>

      <section className="mt-10" aria-labelledby="core-distinction">
        <h2 id="core-distinction" className="font-serif text-2xl">First, an important distinction</h2>
        <p className="mt-3 leading-relaxed">
          California has not enacted a blanket ban on social media or AI.
          It has adopted targeted requirements that attach to particular
          actors, products, users, risks and system capabilities. A governance
          assessment should begin with scope and role, not with the headline
          that a state “regulated AI.”
        </p>
      </section>

      <section className="mt-10 space-y-5" aria-label="Selected laws">
        {topics.map((topic) => (
          <article key={topic.heading} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h2 className="font-serif text-xl">{topic.heading}</h2>
              <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{topic.status}</span>
            </div>
            <p className="mt-3 leading-relaxed">{topic.body}</p>
            <div className="mt-4 rounded-xl bg-muted/50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Governance practice</p>
              <p className="mt-1 leading-relaxed">{topic.practice}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-12" aria-labelledby="operating-model">
        <h2 id="operating-model" className="font-serif text-2xl">Turn legislation into operational controls</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed">
          <li><strong>Determine scope:</strong> identify the legal entity, product, system, user group, role in the AI value chain and statutory thresholds.</li>
          <li><strong>Translate duties:</strong> turn each applicable provision into a control objective, accountable owner and required evidence.</li>
          <li><strong>Test implementation:</strong> inspect design and operating effectiveness; do not treat a written policy as proof that a safeguard works.</li>
          <li><strong>Monitor change:</strong> track amendments, regulations, guidance, enforcement and court orders that can change applicability or timing.</li>
          <li><strong>Preserve evidence:</strong> retain assessments, approvals, test results, incident records, disclosures and remediation decisions with dates and ownership.</li>
        </ol>
      </section>

      <section className="mt-12" aria-labelledby="sources">
        <h2 id="sources" className="font-serif text-2xl">Primary and legal-status sources</h2>
        <ul className="mt-4 space-y-4">
          {sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer" className="font-medium underline underline-offset-4">
                {source.title}
              </a>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{source.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
        Independent educational content from AI Governance Practice. Not legal advice,
        a compliance determination, an audit opinion or an official government resource.
        <div className="mt-4"><Link href="/" className="font-medium text-foreground underline underline-offset-4">← Return to practice</Link></div>
      </footer>
    </main>
  );
}
