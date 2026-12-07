import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Calendar,
  MapPin,
  Sparkles,
  BookOpen,
  ShieldCheck,
  AlertTriangle,
  MessageSquare,
  QrCode,
  Flag,
  CheckCircle2,
} from "lucide-react";
import type { BlogPost } from "@/lib/blog";

interface PostProps {
  post: BlogPost;
}

const policyTrapsMatrix = [
  {
    tactic: "Discounts, cashback, or freebies for reviews",
    example:
      '"Show us a 5-star Google review at billing for ₹200 off or a free follow-up."',
    policyStatus: "Strictly Prohibited (Fake Engagement)",
    risk: "Bulk review sweep, 30+ day lock on new reviews, and a public consumer warning banner on your listing.",
  },
  {
    tactic: "Review gating (pre-screening funnels)",
    example:
      "Sending a WhatsApp/SMS poll where 4–5★ replies get the Google link while 1–3★ replies are diverted to a private form.",
    policyStatus: "Prohibited (Rating Manipulation)",
    risk: "Biased solicitation violates Google's Maps Contributed Content Policy; can strip legitimate reviews in audits.",
  },
  {
    tactic: "Reception Wi-Fi or shared kiosk bursts",
    example:
      "Asking 15 patients, students, or walk-in buyers in a row to post reviews on the clinic's Wi-Fi or a front-desk tablet.",
    policyStatus: "High Automated Filter Trigger",
    risk: "Multiple reviews from the same IP/device cluster frequently get silently unpublished or removed by spam filters.",
  },
  {
    tactic: "Scripted text or forced keywords",
    example:
      '"Please copy-paste this exact sentence mentioning Best Orthopedic Clinic in Salt Lake."',
    policyStatus: "Prohibited (Unnatural Solicitation)",
    risk: "Repeated phrasing patterns flag automated manipulation detectors and erode human buyer trust immediately.",
  },
  {
    tactic: "Bulk 500-contact WhatsApp blasts",
    example:
      "Exporting 2 years of past invoices and blasting a review link to everyone on a single Sunday afternoon.",
    policyStatus: "High Anomaly Trigger",
    risk: "Sudden unnatural review spikes after months of silence often cause Google to hold or suppress incoming reviews.",
  },
  {
    tactic: "Paid review agencies, swaps, or staff accounts",
    example:
      "Buying 50 reviews on Telegram/WhatsApp groups or asking employees and relatives to review from office devices.",
    policyStatus: "Severe Violation (Conflict of Interest)",
    risk: "Public 'Suspected fake reviews were recently removed' badge or outright Google Business Profile suspension.",
  },
];

const responsePlaybookMatrix = [
  {
    scenario: "Detailed 5★ review mentioning a service",
    sla: "Within 24–48 hours",
    goal: "Reinforce gratitude and naturally echo the real service context without robotic keyword stuffing.",
    avoid: "Generic copy-paste 'Thanks for the 5 stars!' or leaking private medical/order details.",
  },
  {
    scenario: "Rating-only 5★ or 4★ (no text)",
    sla: "Within 48 hours",
    goal: "Thank the customer warmly by first name and invite them back or mention your core service naturally.",
    avoid: "Ignoring blank ratings or asking them to edit the review to add keywords.",
  },
  {
    scenario: "Mixed 3★ review with valid friction",
    sla: "Within 24 hours",
    goal: "Acknowledge the specific delay or gap openly, state what you improved, and share a direct support line.",
    avoid: "Defensiveness, blaming the customer, or offering a discount to change the star score.",
  },
  {
    scenario: "Genuine 1★–2★ service complaint",
    sla: "Same day (under 24h)",
    goal: "De-escalate calmly for the next 50 prospective buyers reading your reply; move case/billing resolution offline.",
    avoid: "Arguing publicly, exposing invoice numbers/phone numbers, or demanding they delete the review.",
  },
  {
    scenario: "Suspected fake, spam, or competitor attack",
    sla: "Reply calmly + flag immediately",
    goal: "State politely that you cannot locate a matching customer record, invite verification offline, and flag via Google's tool.",
    avoid: "Accusing a named competitor in public or posting emotional retaliations.",
  },
];

const verticalWorkflows = [
  {
    vertical: "Clinics, Dental & Diagnostic Centers",
    timing: "4–6 hours after appointment or once digital lab report is shared",
    channel: "WhatsApp follow-up from the reception desk number (never patient-identifying medical details)",
    guardrail:
      "Never ask a patient to write their diagnosis in a public reply, and never pressure them to review while waiting at the billing counter on clinic Wi-Fi.",
  },
  {
    vertical: "Coaching Institutes & Academies",
    timing: "After a completed parent-teacher milestone, mock-test cycle, or semester wrap-up",
    channel: "Direct Google review link shared in parent/student closure communication",
    guardrail:
      "Never tie mock-test PDFs, study notes, or fee discounts to leaving a review. Let parents describe faculty support and batch clarity in their own words.",
  },
  {
    vertical: "Packers & Movers, Caterers & Home Services (SABs)",
    timing: "2–12 hours after safe unloading, event completion, or on-site service sign-off",
    channel: "WhatsApp thank-you message from the coordinator who handled the booking",
    guardrail:
      "Crew members should never take a customer's phone in hand to tap stars. Send the direct link after the job is done so the client writes comfortably on their own network.",
  },
  {
    vertical: "Studios, Salons, Workshops & Local Storefronts",
    timing: "At checkout via a clean counter QR standee OR via next-day WhatsApp invoice receipt",
    channel: "Printed QR code linking directly to g.page/r/.../review + digital receipt link",
    guardrail:
      "Keep the QR standee neutral ('Share your honest feedback on Google')—never print 'Leave a 5★ review for 10% off' anywhere in the premises.",
  },
];

const responseTemplates = [
  {
    badge: "Template 01 • Detailed 5★ Review",
    tone: "Warm, specific, natural",
    context: "Customer praised punctual house shifting in South Kolkata",
    reply:
      "Thank you so much, Anirban, for taking the time to share your experience. We are glad our crew could handle your house shifting smoothly and on schedule. Wishing you a comfortable settle-in at your new home—please reach out anytime you or your family need relocation help in Kolkata.",
  },
  {
    badge: "Template 02 • Mixed 3★ Constructive Review",
    tone: "Accountable & calm",
    context: "Customer liked the consultation quality but noted a 35-minute reception wait",
    reply:
      "Thank you for your honest feedback, Priya. We appreciate your kind words about the consultation, and we are genuinely sorry for the 35-minute wait at reception. We have adjusted our evening slot buffer to reduce crowding between appointments. If you would like to share anything else with our clinic coordinator, please reach us directly at [phone/email].",
  },
  {
    badge: "Template 03 • Genuine 1★ Complaint",
    tone: "De-escalating & offline resolution",
    context: "Customer experienced a billing or service delivery error",
    reply:
      "Hello Rajesh, we are sorry to hear that your experience fell short of what you expected from us. We take feedback like this seriously and want to look into what went wrong on our end right away. Please call or WhatsApp our manager directly at [phone] or email [email] with your booking date so we can review and resolve this properly.",
  },
  {
    badge: "Template 04 • Unverified / Suspected Fake 1★",
    tone: "Measured, factual, non-accusatory",
    context: "Blank 1★ profile with no matching invoice, booking, or client record",
    reply:
      "Hello, we take every piece of feedback seriously, though we could not find any matching customer record or enquiry under this name in our system. If you did visit or contact us recently, please write to [email] or call [phone] with your booking reference so we can verify your visit and assist you promptly.",
  },
];

export default function GoogleReviewManagementResponseWorkflowPost({
  post,
}: PostProps) {
  const ctaHref = `/contact?source=blog&article=${post.slug}`;

  return (
    <article className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="text-sm text-gray-text pt-20 pb-6">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-light-bronze transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">→</li>
          <li>
            <Link href="/blog" className="hover:text-light-bronze transition-colors">
              Blog
            </Link>
          </li>
          <li aria-hidden="true">→</li>
          <li aria-current="page" className="text-heading font-medium line-clamp-1">
            Ethical Google Review &amp; Response Workflows (India)
          </li>
        </ol>
      </nav>

      {/* Article Header */}
      <header className="max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-light-bronze">
          <span>{post.category}</span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {post.readTime}
          </span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            <time dateTime={post.publishDate}>Updated {post.modifiedDate}</time>
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-heading font-bold leading-tight text-heading md:text-5xl">
          {post.title}
        </h1>

        <p className="mt-5 text-base leading-relaxed text-gray-text md:text-lg">
          {post.excerpt}
        </p>

        {/* Author Byline & Credentials */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-border-color py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-bronze/40 bg-secondary-bg font-heading text-sm font-bold text-light-bronze">
              SN
            </div>
            <div>
              <p className="text-sm font-semibold text-heading">
                <a
                  href={post.author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-light-bronze transition-colors"
                >
                  {post.author.name}
                </a>
              </p>
              <p className="text-xs text-gray-text">
                {post.author.role} • {post.author.qualification}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-text">
            <MapPin className="w-3.5 h-3.5 text-light-bronze" aria-hidden="true" />
            <span>Santoshpur, Kolkata • Serving Local Businesses Across India</span>
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar Layout */}
      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Primary Article Body */}
        <div className="lg:col-span-8 space-y-12">
          {/* Executive Summary / GEO Quick Answer Box */}
          <section
            aria-label="Executive Summary"
            className="rounded-2xl border border-bronze/40 bg-secondary-bg p-6 md:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Quick Answer — Google Review Governance in 2026</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-heading md:text-base">
              The safest, highest-converting way to earn Google reviews in India is an{" "}
              <strong>unfiltered post-service workflow</strong>: send your official{" "}
              <code className="rounded bg-primary-bg px-1.5 py-0.5 text-xs text-light-bronze">
                g.page/r/.../review
              </code>{" "}
              short link via WhatsApp or a neutral desk QR code <strong>2–24 hours after job completion</strong>, invite every real customer equally with <strong>zero incentives or review gating</strong>, and reply to <strong>100% of reviews within 24–48 hours</strong>. Steady, specific customer reviews on the customer&apos;s own mobile data build durable trust across Google Maps 3-Pack rankings, Place Topics, and Gemini AI recommendations—without risking review sweeps, 30+ day locks, or public warning banners.
            </p>
            <ul className="mt-4 grid gap-2.5 text-xs text-gray-text sm:grid-cols-3">
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">Zero Policy Risk</strong>
                No cashback, no review gating, no reception Wi-Fi bursts
              </li>
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">24–48h Reply SLA</strong>
                Calm, human replies to 5★, 3★, and 1★ feedback alike
              </li>
              <li className="rounded-xl border border-border-color bg-primary-bg p-3">
                <strong className="block text-heading">Maps &amp; Gemini Fuel</strong>
                Natural service &amp; locality words power Place Topics
              </li>
            </ul>
          </section>

          {/* Hero Diagram */}
          <figure className="overflow-hidden rounded-2xl border border-border-color bg-secondary-bg">
            <Image
              src={post.heroImage}
              alt={post.heroImageAlt}
              width={1200}
              height={675}
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 800px"
              className="h-auto w-full object-cover"
            />
            <figcaption className="border-t border-border-color px-5 py-3 text-xs text-gray-text">
              Figure 1: Policy-safe 4-step Google review request and owner response loop compared against the common Indian SMB traps that trigger automated sweeps or profile restrictions.
            </figcaption>
          </figure>

          {/* SECTION 1: Policy Reality */}
          <section id="google-review-policy-traps" className="space-y-5 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
              <span>Section 01 • Policy Enforcement Reality</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Why Shortcuts Backfire in 2026: Google&apos;s Fake Engagement Rules in India
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Walk into almost any local clinic, coaching center, salon, or service office in Kolkata, Bengaluru, or Delhi NCR, and you will still see outdated advice from 2019 in action: <em>&ldquo;Leave a 5-star review for ₹100 off,&rdquo;</em> front-desk staff handing customers an office tablet on shop Wi-Fi, or agencies selling bulk 5-star packs over WhatsApp.
            </p>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Under Google&apos;s current <strong>Maps Contributed Content &amp; Fake Engagement Policy</strong>, automated machine-learning detectors evaluate far more than the star count. They inspect account history, device/IP clustering, sudden velocity spikes, and solicitation patterns. When a listing trips those safeguards, Google now applies four escalating penalties:
            </p>
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-gray-text md:text-base">
              <li>
                <strong className="text-heading">Silent or bulk review removal:</strong> Both synthetic and legitimate reviews posted during an anomalous spike can vanish overnight.
              </li>
              <li>
                <strong className="text-heading">Temporary review restrictions:</strong> Google can block your Business Profile from receiving any new reviews for 30 days or longer.
              </li>
              <li>
                <strong className="text-heading">Public consumer warning banners:</strong> Google increasingly displays a visible warning directly on offending listings stating that suspected fake reviews were recently removed—destroying buyer trust far worse than a 4.3★ rating ever could.
              </li>
              <li>
                <strong className="text-heading">Full profile suspension:</strong> Repeat manipulation or conflict-of-interest review rings can trigger a hard suspension requiring formal{" "}
                <Link
                  href="/blog/fix-suspended-google-business-profile-india"
                  className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                >
                  video verification and reinstatement appeals
                </Link>
                .
              </li>
            </ol>

            {/* Accessible Keyboard-Scrollable Policy Traps Matrix */}
            <div className="pt-2">
              <h3
                id="policy-traps-table-heading"
                className="text-lg font-heading font-bold text-heading"
              >
                6 Common Indian SMB Review Traps vs. Google Enforcement Risk
              </h3>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="policy-traps-table-heading"
                className="mt-4 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze/50"
              >
                <table className="w-full min-w-[680px] border-collapse text-left text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border-color bg-primary-bg/70 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                      <th scope="col" className="px-4 py-3.5">Tactic</th>
                      <th scope="col" className="px-4 py-3.5">Typical Real-World Example</th>
                      <th scope="col" className="px-4 py-3.5">Policy Classification</th>
                      <th scope="col" className="px-4 py-3.5">Enforcement Consequence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color/60 text-gray-text">
                    {policyTrapsMatrix.map((row) => (
                      <tr key={row.tactic} className="align-top">
                        <th scope="row" className="px-4 py-3.5 font-semibold text-heading">
                          {row.tactic}
                        </th>
                        <td className="px-4 py-3.5 leading-relaxed">{row.example}</td>
                        <td className="px-4 py-3.5 font-medium text-light-bronze">
                          {row.policyStatus}
                        </td>
                        <td className="px-4 py-3.5 leading-relaxed">{row.risk}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-text">
                Tip: Scroll horizontally (or tab into the table and use arrow keys) on mobile screens to inspect every column.
              </p>
            </div>
          </section>

          {/* SECTION 2: 4-Step Ethical Workflow */}
          <section id="ethical-review-workflow" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>Section 02 • Repeatable Daily Habit</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              The 4-Step Ethical Review Request Workflow for Indian Local Businesses
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Most businesses fail at reviews for a simple operational reason: they remember to ask once every four months, panic, and blast 200 old contacts in one afternoon. Replace panic bursts with a calm, four-step habit built into your existing billing or delivery closure:
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5">
                <span className="inline-block rounded-full bg-primary-bg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-light-bronze border border-border-color">
                  Step 01 • Official Direct Link
                </span>
                <h3 className="text-lg font-heading font-bold text-heading">
                  Use Your Clean GBP Review Short Link
                </h3>
                <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                  Open your verified Google Business Profile inside Google Search, click <strong>Ask for reviews</strong>, and copy your official{" "}
                  <code className="rounded bg-primary-bg px-1 py-0.5 text-xs text-light-bronze">
                    https://g.page/r/.../review
                  </code>{" "}
                  URL. It opens the exact review composer modal in one tap—eliminating the friction of asking busy customers to search your name manually.
                </p>
              </div>

              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5">
                <span className="inline-block rounded-full bg-primary-bg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-light-bronze border border-border-color">
                  Step 02 • Peak Trust Timing
                </span>
                <h3 className="text-lg font-heading font-bold text-heading">
                  Ask 2–24 Hours After Completion
                </h3>
                <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                  Never ask before a service is finished or stand over a customer while they tap stars at reception. Send your follow-up message 2–24 hours after completion—when the client is relaxed, back on their own 4G/5G mobile network, and the experience is still fresh.
                </p>
              </div>

              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5">
                <span className="inline-block rounded-full bg-primary-bg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-light-bronze border border-border-color">
                  Step 03 • Open, Unfiltered Invite
                </span>
                <h3 className="text-lg font-heading font-bold text-heading">
                  Invite Every Real Client Equally
                </h3>
                <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                  Do not route &ldquo;happy&rdquo; customers to Google and &ldquo;unhappy&rdquo; customers elsewhere. Send the exact same polite invitation to every completed client, and encourage honest detail—not a specific star rating or pre-written sentence.
                </p>
              </div>

              <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-2.5">
                <span className="inline-block rounded-full bg-primary-bg px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-light-bronze border border-border-color">
                  Step 04 • Steady Weekly Rhythm
                </span>
                <h3 className="text-lg font-heading font-bold text-heading">
                  Aim for Consistency Over Spikes
                </h3>
                <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                  Inviting 3 to 10 real customers every week builds a natural, defensible velocity curve. Three fresh, detailed reviews every month outperform a suspicious 40-review weekend spike followed by six months of silence.
                </p>
              </div>
            </div>

            {/* Copy-Ready WhatsApp Ask Template */}
            <div className="rounded-2xl border border-bronze/40 bg-secondary-bg p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-light-bronze">
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Policy-Safe WhatsApp Follow-Up Message (Adaptable)</span>
              </div>
              <blockquote className="rounded-xl border border-border-color bg-primary-bg p-4 text-sm italic leading-relaxed text-heading">
                &ldquo;Hello [Customer Name], thank you for choosing [Business Name] for your [service, e.g., dental consultation / home relocation] today. If you have 30 seconds, we would genuinely appreciate your honest feedback on Google—even a brief note on what went well or what we can improve helps other local families make an informed choice: [Your Official g.page Review Link]. Thank you again!&rdquo;
              </blockquote>
              <p className="text-xs text-gray-text">
                Why this works cleanly: it asks for <em>honest</em> feedback (zero bias), offers zero reward or cashback, avoids dictating keywords, and gently invites a specific note instead of a blank star tap.
              </p>
            </div>

            {/* Industry-Specific Timing Cards */}
            <div className="space-y-4">
              <h3 className="text-lg font-heading font-bold text-heading">
                Industry-Specific Review Timing Across Indian Local Markets
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {verticalWorkflows.map((item) => (
                  <div
                    key={item.vertical}
                    className="rounded-2xl border border-border-color bg-secondary-bg p-5 space-y-2.5"
                  >
                    <h4 className="font-heading text-base font-bold text-heading">
                      {item.vertical}
                    </h4>
                    <p className="text-xs text-gray-text leading-relaxed">
                      <strong className="text-heading">Best timing:</strong> {item.timing}
                    </p>
                    <p className="text-xs text-gray-text leading-relaxed">
                      <strong className="text-heading">Channel:</strong> {item.channel}
                    </p>
                    <p className="text-xs text-gray-text leading-relaxed border-t border-border-color/60 pt-2">
                      <strong className="text-light-bronze">Compliance guardrail:</strong>{" "}
                      {item.guardrail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 3: Maps & Gemini AI Signals */}
          <section id="reviews-maps-and-gemini-ai" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Section 03 • Google Maps &amp; AI Search Impact</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              How Customer Reviews &amp; Owner Replies Shape Google Maps and Gemini AI
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              In 2026, Google reviews are no longer just a star badge next to your phone number—they act as structured, third-party language that both <strong>Google Maps Local 3-Pack</strong> and <strong>AI search engines (Google AI Overviews, Gemini, and ChatGPT Search)</strong> parse to understand what your business actually excels at. As we mapped in our{" "}
              <Link
                href="/blog/ai-search-optimization-geo-vs-aeo-vs-seo"
                className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
              >
                AI Search Optimization (GEO vs. AEO vs. SEO) guide
              </Link>
              , real customer sentiment carries heavy local recommendation weight alongside your website&apos;s on-page entity clarity.
            </p>

            {/* Inline Diagram 2 */}
            <figure className="overflow-hidden rounded-2xl border border-border-color bg-secondary-bg">
              <Image
                src="/images/blog/review-signals-maps-gemini-ai-2026.webp"
                alt="Diagram showing how review velocity, Place Topics text, and owner response governance feed Google Maps and Gemini AI"
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 800px"
                className="h-auto w-full object-cover"
              />
              <figcaption className="border-t border-border-color px-5 py-3 text-xs text-gray-text">
                Figure 2: The three review signal pillars evaluated across Google Maps justifications, Local 3-Pack conversion, and Gemini local recommendations—paired with recorded client portfolio snapshots.
              </figcaption>
            </figure>

            <div className="space-y-4 text-sm leading-relaxed text-gray-text md:text-base">
              <p>
                <strong className="text-heading">1. Review Justifications &amp; Place Topics:</strong>{" "}
                When a user searches <em>&ldquo;packers and movers in Haltu&rdquo;</em> or <em>&ldquo;JEE coaching in Dankuni,&rdquo;</em> Google Maps often pulls a highlighted quote snippet directly beneath your listing (a <em>Review Justification</em>). Blank 5★ taps never generate justifications—real customer sentences describing punctuality, care, faculty guidance, or clean facilities do.
              </p>
              <p>
                <strong className="text-heading">2. Recency &amp; Sustained Velocity:</strong>{" "}
                A clinic with 45 reviews—four of them written in the past 30 days—frequently feels safer to both buyers and algorithms than a listing with 180 reviews whose last review was posted in early 2023. Fresh reviews confirm operational continuity.
              </p>
              <p>
                <strong className="text-heading">3. Why 4.7★–4.9★ Often Converts Better Than Artificial 5.0★:</strong>{" "}
                Modern Indian buyers are skeptical of perfection. A listing with a handful of generic 5★ ratings from accounts with only 1 review looks staged. By contrast, authentic profiles with deep, varied review histories—such as recorded snapshots across our{" "}
                <Link
                  href="/case-studies"
                  className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                >
                  client portfolio
                </Link>{" "}
                like <strong>Science Squad (5.0★, 30+)</strong>, <strong>Bharat Relocators (4.9★, 300+)</strong>, <strong>Nayak Decorators (4.8★, 50+)</strong>, and <strong>Republic Packers and Movers (4.7★, 600+)</strong>—show consistent real-world volume that both humans and AI summarizers trust.
              </p>
              <p>
                <strong className="text-heading">4. The ≥3.5★ Eligibility Baseline:</strong>{" "}
                When users ask Gemini or Google Maps for <em>&ldquo;best&rdquo;</em> or <em>&ldquo;top-rated&rdquo;</em> providers nearby, Google routinely filters out listings below 4.0★ or 3.5★. Consistent review governance protects your listing from dropping below that threshold after two isolated bad weeks.
              </p>
            </div>
          </section>

          {/* SECTION 4: Owner Response Playbook & Templates */}
          <section id="owner-response-playbook" className="space-y-6 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Section 04 • Owner Response System</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Owner Response Playbook &amp; Ready-to-Adapt Templates (24–48h SLA)
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              Google explicitly states in its official Business Profile documentation that{" "}
              <strong>responding to reviews shows customers you value their feedback</strong>. More importantly, remember who actually reads your reply to a 1-star or 3-star review: it is rarely just the angry reviewer—it is the <strong>next 50 prospective buyers</strong> sorting your profile by <em>&ldquo;Lowest&rdquo;</em> to see how you behave when something goes wrong.
            </p>

            {/* Accessible Keyboard-Scrollable Response Playbook Table */}
            <div className="pt-1">
              <h3
                id="response-playbook-table-heading"
                className="text-lg font-heading font-bold text-heading"
              >
                Response Timing, Goal &amp; Guardrails by Review Type
              </h3>
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="response-playbook-table-heading"
                className="mt-4 overflow-x-auto rounded-2xl border border-border-color bg-secondary-bg focus:outline-none focus:ring-2 focus:ring-bronze/50"
              >
                <table className="w-full min-w-[660px] border-collapse text-left text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border-color bg-primary-bg/70 text-[11px] font-bold uppercase tracking-wider text-light-bronze">
                      <th scope="col" className="px-4 py-3.5">Review Scenario</th>
                      <th scope="col" className="px-4 py-3.5">Target SLA</th>
                      <th scope="col" className="px-4 py-3.5">Primary Objective</th>
                      <th scope="col" className="px-4 py-3.5">What to Avoid</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-color/60 text-gray-text">
                    {responsePlaybookMatrix.map((row) => (
                      <tr key={row.scenario} className="align-top">
                        <th scope="row" className="px-4 py-3.5 font-semibold text-heading">
                          {row.scenario}
                        </th>
                        <td className="px-4 py-3.5 font-medium text-light-bronze whitespace-nowrap">
                          {row.sla}
                        </td>
                        <td className="px-4 py-3.5 leading-relaxed">{row.goal}</td>
                        <td className="px-4 py-3.5 leading-relaxed">{row.avoid}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 4 Copy-Ready Templates */}
            <div className="space-y-4">
              <h3 className="text-lg font-heading font-bold text-heading">
                4 Clean Owner Response Templates (Customize Every Reply)
              </h3>
              <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                Treat these as structural starting points—always swap in the customer&apos;s first name and one genuine detail from their review so your profile never reads like an automated bot.
              </p>
              <div className="grid gap-4">
                {responseTemplates.map((tpl) => (
                  <div
                    key={tpl.badge}
                    className="rounded-2xl border border-border-color bg-secondary-bg p-5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-light-bronze">
                        {tpl.badge}
                      </span>
                      <span className="rounded-full border border-border-color bg-primary-bg px-3 py-0.5 text-[11px] text-gray-text">
                        Tone: {tpl.tone}
                      </span>
                    </div>
                    <p className="text-xs text-gray-text">
                      <strong className="text-heading">Scenario:</strong> {tpl.context}
                    </p>
                    <blockquote className="rounded-xl border border-border-color bg-primary-bg p-4 text-xs leading-relaxed text-heading md:text-sm">
                      &ldquo;{tpl.reply}&rdquo;
                    </blockquote>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Review Flagging / Spam Protocol */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-light-bronze">
                <Flag className="w-4 h-4" aria-hidden="true" />
                <span>How to Report Fake or Policy-Violating Reviews Properly</span>
              </div>
              <p className="text-xs leading-relaxed text-gray-text md:text-sm">
                Be wary of any agency selling &ldquo;guaranteed negative review deletion.&rdquo; Google does{" "}
                <strong>not</strong> remove honest negative reviews simply because you disagree with a customer. However, if a review clearly violates Google&apos;s policies (competitor spam, hate speech, off-topic rants, extortion, or a former employee conflict of interest), follow this exact 3-step escalation path:
              </p>
              <ol className="list-decimal space-y-2 pl-5 text-xs leading-relaxed text-gray-text md:text-sm">
                <li>
                  <strong className="text-heading">Reply calmly first:</strong> Post a short, factual response (Template 04 above) so prospective customers see your professionalism immediately—even while Google reviews your report.
                </li>
                <li>
                  <strong className="text-heading">Flag via Google&apos;s Review Management Tool:</strong> Sign in to the Google account managing your Business Profile and use Google&apos;s official <em>Manage your reviews</em> workflow to select the exact policy category (Spam, Conflict of Interest, Off-topic, or Harassment).
                </li>
                <li>
                  <strong className="text-heading">Track and submit one clear appeal if rejected:</strong> Wait 3–5 business days for the initial decision. If a clearly fraudulent competitor attack stays live, submit a single one-time appeal with concise factual notes (e.g., multiple 1★ attacks from identical accounts posted within minutes across local competitors).
                </li>
              </ol>
            </div>
          </section>

          {/* SECTION 5: Action Checklist */}
          <section id="weekly-governance-checklist" className="space-y-4 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Section 05 • 15-Minute Weekly Routine</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              A Realistic 15-Minute Weekly Reputation Routine for Busy Owners
            </h2>
            <p className="text-sm leading-relaxed text-gray-text md:text-base">
              You do not need expensive third-party SaaS dashboards to maintain a trusted profile. Assign one person on your team (or partner with a{" "}
              <Link
                href="/services/reputation-management"
                className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
              >
                transparent reputation management workflow
              </Link>
              ) to run these five checks every week:
            </p>
            <ul className="space-y-3 text-sm text-gray-text">
              <li className="flex items-start gap-3 rounded-xl border border-border-color bg-secondary-bg p-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-light-bronze" aria-hidden="true" />
                <span>
                  <strong className="text-heading">Audit completed jobs (5 mins):</strong> Confirm every customer served this week received one polite WhatsApp or digital invoice review link—no duplicates, no filtering.
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-xl border border-border-color bg-secondary-bg p-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-light-bronze" aria-hidden="true" />
                <span>
                  <strong className="text-heading">Reply to 100% of new reviews (5 mins):</strong> Clear all unanswered 5★, 4★, 3★, and 1★ reviews within 24–48 hours using personalized, non-repetitive language.
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-xl border border-border-color bg-secondary-bg p-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-light-bronze" aria-hidden="true" />
                <span>
                  <strong className="text-heading">Log operational friction (3 mins):</strong> If two customers mention wait times, phone pickup delays, or unclear pricing in the same month, fix the underlying business workflow—not just the public reply.
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-xl border border-border-color bg-secondary-bg p-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-light-bronze" aria-hidden="true" />
                <span>
                  <strong className="text-heading">Check profile Q&amp;A &amp; photos (2 mins):</strong> Keep hours, primary categories, and real workplace photos aligned with your{" "}
                  <Link
                    href="/blog/google-business-profile-optimization-checklist"
                    className="font-semibold text-light-bronze underline underline-offset-4 hover:text-heading"
                  >
                    9-step GBP optimization checklist
                  </Link>
                  .
                </span>
              </li>
            </ul>
          </section>

          {/* SECTION 6: Native Accessible FAQ (Zero FAQPage JSON-LD) */}
          <section id="faq" className="space-y-4 border-t border-border-color pt-10 scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-light-bronze">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-heading md:text-3xl">
              Google Review &amp; Reputation Management FAQs
            </h2>

            <div className="mt-4 space-y-4">
              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Why do genuine Google reviews sometimes disappear after a customer posts them?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-border-color/50 pt-4 text-sm leading-relaxed text-gray-text">
                  <p>
                    Google&apos;s automated spam filters frequently hold back or remove even genuine reviews if multiple customers post from your shop or clinic Wi-Fi, if the reviewer&apos;s Google account is brand new with zero Maps history, if the review contains links/phone numbers, or if your profile receives an unusually sharp spike of reviews in a single day. Asking clients to share feedback on their own mobile network at a steady weekly pace dramatically reduces false removals.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Is it allowed to offer a small ₹50–₹200 discount or gift for leaving a Google review in India?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-border-color/50 pt-4 text-sm leading-relaxed text-gray-text">
                  <p>
                    No. Google&apos;s Fake Engagement Policy explicitly prohibits offering money, discounts, free products, vouchers, or special perks in exchange for posting, editing, or removing a review—even if you say &ldquo;any honest rating.&rdquo; If reported or detected, it can result in review deletion, a 30+ day block on new reviews, or a public warning banner on your profile.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Does replying to Google reviews directly improve Google Maps rankings?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-border-color/50 pt-4 text-sm leading-relaxed text-gray-text">
                  <p>
                    Owner replies are not a magic keyword-stuffing shortcut, so stuffing &ldquo;Best Dentist in Salt Lake Kolkata&rdquo; into every reply will not catapult you to #1. However, Google officially recommends replying to reviews to build customer trust, and consistent, thoughtful replies measurably improve conversion actions (calls, website clicks, and direction taps) when prospective buyers compare two nearby businesses.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>How should we handle a genuine 1-star review from an unhappy customer?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-border-color/50 pt-4 text-sm leading-relaxed text-gray-text">
                  <p>
                    Respond within 24 hours with a calm, respectful tone. Acknowledge their frustration without debating line-by-line in public, avoid sharing private personal or billing details, and provide a direct phone number or email to resolve the matter offline. Never pressure or bribe them to delete the review—sometimes satisfied resolution naturally prompts a customer to update their own feedback, and even when it stays, future buyers respect your professionalism.
                  </p>
                </div>
              </details>

              <details className="group rounded-2xl border border-border-color bg-secondary-bg p-6 transition-colors duration-200 open:border-bronze/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-bold text-heading md:text-lg">
                  <span>Can Spot My Business remove a legitimate bad review or guarantee a 5.0★ score?</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-light-bronze transition-transform duration-300 group-open:rotate-180"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="mt-4 space-y-3 border-t border-border-color/50 pt-4 text-sm leading-relaxed text-gray-text">
                  <p>
                    No—and any agency promising guaranteed removal of genuine criticism or guaranteed 5.0★ ratings is risking your entire listing. From our Santoshpur, Kolkata team, we help businesses across India set up compliant post-service review links, weekly response workflows, and evidence-based reporting exclusively for genuinely policy-violating spam.
                  </p>
                </div>
              </details>
            </div>
          </section>

          {/* Bottom Conversion CTA */}
          <section className="rounded-2xl border border-bronze/40 bg-secondary-bg p-8 md:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
              Ethical Reputation Governance
            </p>
            <h2 className="mt-2 text-2xl font-heading font-bold text-heading md:text-3xl">
              Want a Clean, Policy-Safe Review &amp; GBP System for Your Business?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-text md:text-base">
              Spot My Business operates from Santoshpur, Kolkata and supports local businesses across India remotely with Google Business Profile alignment, ethical review workflows, and reply governance—transparently scoped with zero fake reviews, zero review gating, and zero guaranteed star scores.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href={ctaHref}
                className="rounded-full bg-gradient-to-r from-bronze to-light-bronze px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-bronze/20"
              >
                Review Your Reputation Workflow
              </Link>
              <Link
                href="/services/reputation-management"
                className="rounded-full border border-border-color px-6 py-3 text-sm font-semibold text-gray-text transition-colors hover:text-heading"
              >
                Explore Reputation Management →
              </Link>
            </div>
          </section>
        </div>

        {/* Sticky Sidebar Area */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="sticky top-28 space-y-6">
            {/* Jump-Link Table of Contents */}
            <nav
              aria-label="Article Section Navigation"
              className="rounded-2xl border border-border-color bg-secondary-bg p-6"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                On This Page
              </p>
              <h3 className="mt-2 text-base font-heading font-bold text-heading">
                Google Review Workflow Guide
              </h3>

              <ol className="mt-4 space-y-2.5 text-xs text-gray-text">
                <li>
                  <a
                    href="#google-review-policy-traps"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    1. 2026 Policy Traps &amp; Enforcement Risks
                  </a>
                </li>
                <li>
                  <a
                    href="#ethical-review-workflow"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    2. 4-Step Ethical Request Workflow
                  </a>
                </li>
                <li>
                  <a
                    href="#reviews-maps-and-gemini-ai"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    3. Maps Place Topics &amp; Gemini AI
                  </a>
                </li>
                <li>
                  <a
                    href="#owner-response-playbook"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    4. Owner Response Playbook &amp; Templates
                  </a>
                </li>
                <li>
                  <a
                    href="#weekly-governance-checklist"
                    className="hover:text-light-bronze transition-colors block"
                  >
                    5. 15-Minute Weekly Routine
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="hover:text-light-bronze transition-colors block font-semibold text-heading"
                  >
                    • Frequently Asked Questions
                  </a>
                </li>
              </ol>

              <div className="mt-6 border-t border-border-color pt-4">
                <Link
                  href={ctaHref}
                  className="w-full inline-block text-center rounded-xl bg-primary-bg border border-border-color py-2.5 text-xs font-semibold text-light-bronze hover:border-bronze transition-colors"
                >
                  Audit Your GBP &amp; Reviews →
                </Link>
              </div>
            </nav>

            {/* Related Service Pillars */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                Related Service Pillars
              </p>
              <h3 className="mt-2 text-base font-heading font-bold text-heading">
                Trust &amp; Local Discovery
              </h3>

              <div className="mt-4 space-y-3 text-xs">
                <Link
                  href="/services/reputation-management"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Reputation Management</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Policy-safe review links, monitoring, and calm reply governance.
                  </p>
                </Link>

                <Link
                  href="/services/google-business-profile-optimization"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">
                    Google Business Profile Optimization
                  </p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Categories, services, NAP accuracy, and active profile health.
                  </p>
                </Link>

                <Link
                  href="/services/google-maps-seo"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">Google Maps SEO</p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Storefront pin accuracy, SAB boundaries, and local 3-pack signals.
                  </p>
                </Link>

                <Link
                  href="/services/ai-search-optimization"
                  className="block rounded-lg p-2.5 hover:bg-primary-bg transition-colors border border-transparent hover:border-border-color"
                >
                  <p className="font-semibold text-heading">
                    AI Search Optimization (GEO &amp; AEO)
                  </p>
                  <p className="text-[11px] text-gray-text mt-0.5">
                    Aligning structured data and third-party sentiment for Gemini &amp; AI Overviews.
                  </p>
                </Link>
              </div>
            </div>

            {/* Verified Portfolio Proof */}
            <div className="rounded-2xl border border-border-color bg-secondary-bg p-6 space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-bronze">
                Verified Local Profiles
              </p>
              <h3 className="text-base font-heading font-bold text-heading">
                Inspect Our Client Portfolio
              </h3>
              <p className="text-xs leading-relaxed text-gray-text">
                Explore live Google Business Profiles and websites we support across education, relocation, hospitality, and music in Kolkata and West Bengal.
              </p>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-light-bronze hover:underline"
              >
                <span>View Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
