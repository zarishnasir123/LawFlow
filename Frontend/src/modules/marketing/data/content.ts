import {
  BadgeCheck,
  Banknote,
  BookOpenCheck,
  Bot,
  CalendarDays,
  FileSignature,
  FileText,
  Gavel,
  History,
  Landmark,
  Lock,
  MessagesSquare,
  PenLine,
  Scale,
  ScrollText,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Every word on the landing page lives here so copy can be edited without
 * touching layout. Claims are kept to what the product actually does — see
 * README §2 for the scope boundary the page is careful not to overstate.
 */

/**
 * Decorative backdrop artwork, served from `Frontend/public/marketing/`.
 * Optional — ParallaxBackdrop renders them as CSS backgrounds, so a missing file
 * simply shows nothing rather than breaking the section. See `IMAGE-BRIEF.md` in
 * this module for dimensions and the Gemini prompts.
 *
 * **This is the one place to tune how visible the artwork is.** `opacity` is the
 * dial; `speed` is how far it drifts against the scroll.
 *
 * Ceiling on opacity is readability, not taste: `howItWorks` carries the most
 * body copy and sits on paper, so it is the first place text goes muddy. If you
 * push these further and small grey text starts to struggle, that is the limit.
 */
export const MARKETING_BACKDROPS = {
  hero: { src: "/marketing/hero-backdrop.webp", opacity: 0.38, speed: 0.1 },
  howItWorks: {
    src: "/marketing/section-how-it-works.webp",
    opacity: 0.24,
    speed: 0.07,
  },
  caseTypes: {
    src: "/marketing/band-case-types.webp",
    opacity: 0.32,
    speed: 0.16,
  },
  finalCta: { src: "/marketing/band-cta.webp", opacity: 0.3, speed: 0.14 },
} as const;

export const NAV_LINKS = [
  { href: "#what-is", label: "What it is" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#roles", label: "Who it's for" },
  { href: "#case-types", label: "Case types" },
  { href: "#faq", label: "FAQ" },
] as const;

export const HERO = {
  eyebrow: "Civil & family courts · Pakistan",
  headline: "Your court case, from first draft to hearing date.",
  headlineAccent: "In one place.",
  lede: "LawFlow is where you and a verified advocate build the case file together, e-sign it, submit it to the court registrar, and follow every hearing date online. The hearing itself still happens in the courtroom.",
  primaryCta: "Get started",
  secondaryCta: "See how it works",
  proofPoints: [
    "10 case types",
    "Verified advocates only",
    "E-signed case files",
    "Secure online payments",
  ],
} as const;

/** The animated status rail in the hero card. Mirrors the real case lifecycle:
 *  draft → submitted → accepted, with signing in between. */
export const HERO_CASE_STAGES = [
  { label: "Draft prepared", meta: "Recovery of Money" },
  { label: "Signed by both parties", meta: "1 signed PDF" },
  { label: "Submitted to registrar", meta: "Gujranwala" },
  { label: "Accepted by the court", meta: "Case lodged" },
] as const;

export const HERO_CASE_CARD = {
  title: "Suit for Recovery of Money",
  subtitle: "Civil · Gujranwala",
  hearingLabel: "First hearing",
  hearingValue: "Thu 14 Aug · 10:00 AM",
  hearingMeta: "Court Room 2 · First Appearance",
} as const;

export const WHAT_IS = {
  eyebrow: "What is LawFlow?",
  heading: "Getting a case into court, without the paperwork run-around",
  lede: "Today a petition is drafted by hand, signed on paper, walked to the court's registry office, and then everyone keeps phoning to ask when the next hearing is. LawFlow takes that whole journey — everything before the courtroom — online.",
  points: [
    {
      icon: Users,
      title: "You and your advocate work in the same file",
      body: "No emailing drafts back and forth. The case file lives in one place, and you both see the current version.",
    },
    {
      icon: Landmark,
      title: "The registrar receives it online",
      body: "Your advocate submits the signed file to the registrar of the right tehsil, who accepts it or sends it back with remarks.",
    },
    {
      icon: CalendarDays,
      title: "Hearing dates come to you",
      body: "Once the case is accepted, every hearing date the court assigns appears on your dashboard — no phone calls needed.",
    },
  ],
  boundaryTitle: "What LawFlow does not do",
  boundaryPoints: [
    "It does not file cases into the judiciary's own computer system.",
    "It does not hold hearings online — you attend in person, before a real judge.",
    "It does not replace your advocate, and it never gives you legal advice directly.",
  ],
  boundaryNote:
    "The court registrar is the human bridge between LawFlow and the courtroom. That boundary is deliberate.",
} as const;

export const HOW_IT_WORKS = {
  eyebrow: "How it works",
  heading: "Five steps, start to finish",
  lede: "The same path every case takes through LawFlow — whether it is a Khula petition or a suit for recovery of money.",
  steps: [
    {
      icon: Search,
      title: "Find a verified advocate",
      body: "Browse advocates by specialisation and district, read their reviews and published fees, then start chatting. Only advocates checked against their Bar Council licence appear in the directory.",
    },
    {
      icon: FileText,
      title: "Build the case file",
      body: "Your advocate drafts the petition on the court's own Word template, so the formatting the court expects is preserved exactly. Evidence photos attach straight to the file.",
    },
    {
      icon: FileSignature,
      title: "Both of you sign",
      body: "You and your advocate e-sign the document in the browser. LawFlow compiles it into a single signed PDF — the same pages you approved, nothing re-rendered afterwards.",
    },
    {
      icon: Landmark,
      title: "Submit to the registrar",
      body: "The signed file goes to the registrar of your tehsil, who either accepts it or returns it with remarks so your advocate can fix and resend.",
    },
    {
      icon: CalendarDays,
      title: "Track hearings and pay",
      body: "Hearing dates, court room and stage land on your dashboard. Fees are paid online in one go or in installments, with a receipt for every payment.",
    },
  ],
} as const;

export interface RoleContent {
  id: string;
  tab: string;
  title: string;
  lede: string;
  bullets: { icon: LucideIcon; text: string }[];
}

export const ROLES: {
  eyebrow: string;
  heading: string;
  lede: string;
  items: RoleContent[];
} = {
  eyebrow: "Who it's for",
  heading: "Three people, one case file",
  lede: "A client, an advocate and a court registrar each see the same case from their own side.",
  items: [
    {
      id: "client",
      tab: "For clients",
      title: "Know exactly where your case stands",
      lede: "No more guessing, and no more phoning the court to ask about the next date.",
      bullets: [
        { icon: Search, text: "Find and compare verified advocates by specialisation, experience, fees and client reviews" },
        { icon: MessagesSquare, text: "Chat with your advocate in real time — share documents and send voice notes" },
        { icon: PenLine, text: "E-sign your case documents from your phone, and download the signed file" },
        { icon: CalendarDays, text: "See your case status in plain language, plus every upcoming hearing date" },
        { icon: Banknote, text: "Pay fees in installments and download a receipt for each one" },
      ],
    },
    {
      id: "lawyer",
      tab: "For advocates",
      title: "Draft, sign and submit without leaving your desk",
      lede: "Everything from the first draft to the payout, in one workspace.",
      bullets: [
        { icon: FileText, text: "Draft on the court's real Word template — margins, fonts and page layout stay intact" },
        { icon: Bot, text: "Ask the AI Legal Assistant, or have it tidy grammar and formalise a passage you select" },
        { icon: FileSignature, text: "Request signatures per page, per signer, and get one compiled signed PDF back" },
        { icon: Gavel, text: "Submit to the registrar and see returned cases with the remarks that need fixing" },
        { icon: Banknote, text: "Set your fees, split them into installments, and request a payout of your balance" },
      ],
    },
    {
      id: "registrar",
      tab: "For court registrars",
      title: "A clean queue instead of a stack of files",
      lede: "Every submission for your tehsil, with the signed file attached and ready to read.",
      bullets: [
        { icon: ScrollText, text: "Review submitted case files with the signed PDF in front of you" },
        { icon: BadgeCheck, text: "Accept a case, or return it with remarks the advocate can act on" },
        { icon: CalendarDays, text: "Confirm the slot LawFlow proposes, or pick another — weekends and court holidays are skipped automatically" },
        { icon: Gavel, text: "Record the outcome of each hearing, and reschedule or cancel when the bench does" },
        { icon: Landmark, text: "Manage the court holiday calendar for your registry" },
      ],
    },
  ],
};

export const DIFFERENTIATORS = {
  eyebrow: "What makes it different",
  heading: "Built around how these courts actually work",
  lede: "Not a generic case tracker with a legal skin on top.",
  items: [
    {
      icon: BookOpenCheck,
      title: "The court's own templates",
      body: "Each of the ten case types carries the real .docx the court expects, together with the law it is filed under — the CPC, the Specific Relief Act, the Family Courts Act and the rest. Your advocate edits inside that template, so what the registrar receives looks like what a registrar expects to receive.",
      highlight: "10 templates · governing law on every case type",
    },
    {
      icon: Bot,
      title: "An AI assistant that stays in its lane",
      body: "The assistant answers only on Pakistani civil and family matters within LawFlow's ten case types, grounded in named statutes and landmark judgments. Ask it about criminal, tax or immigration law and it declines instead of inventing an answer — and it is instructed never to guess a citation.",
      highlight: "Scope-locked · saved conversations · suggested follow-ups",
    },
    {
      icon: FileSignature,
      title: "Signatures that hold up",
      body: "Both parties sign in the browser, each signature placed on the page it belongs to. LawFlow then compiles exactly the pages the signer approved into one PDF — the document is never re-rendered behind your back after signing.",
      highlight: "Per-page placement · one compiled signed PDF",
    },
    {
      icon: Banknote,
      title: "Payments with the maths shown",
      body: "Pay the whole fee at once or split it into installments with their own due dates. Every payment is confirmed directly with the payment provider, so it cannot be faked, and the platform's commission is recorded on the transaction itself.",
      highlight: "Installments · receipts · overdue reminders",
    },
  ],
} as const;

export const CASE_TYPES = {
  eyebrow: "Case types",
  heading: "Ten matters, ready to file",
  lede: "Each one ships with the court's template and the law it is brought under.",
  civil: [
    { name: "Recovery of Money", law: "CPC 1908 · Contract Act 1872" },
    { name: "Permanent Injunction", law: "Specific Relief Act 1877" },
    { name: "Declaration", law: "Specific Relief Act 1877" },
    { name: "Specific Performance of Agreement", law: "Specific Relief Act 1877" },
    { name: "Possession of Property", law: "CPC 1908" },
  ],
  family: [
    { name: "Khula", law: "Dissolution of Muslim Marriages Act 1939" },
    { name: "Maintenance (Wife & Children)", law: "MFLO 1961 · Family Courts Act 1964" },
    { name: "Recovery of Dowry Articles", law: "Dowry & Bridal Gifts Act 1976" },
    { name: "Custody of Minors (Hizanat)", law: "Guardians and Wards Act 1890" },
    { name: "Restitution of Conjugal Rights", law: "Family Courts Act 1964" },
  ],
  footnote:
    "Currently serving the Gujranwala district registries — Gujranwala, Gujranwala City & Sadar, Kamoke, Nowshera Virkan and Wazirabad.",
} as const;

export const TRUST = {
  eyebrow: "Trust & security",
  heading: "Why you can rely on what you see here",
  items: [
    {
      icon: ShieldCheck,
      title: "Advocates are checked, not self-declared",
      body: "Every advocate uploads their law degree and Bar Council licence card. An administrator reviews both, and the ID number is read straight off the licence card and matched against what was entered.",
    },
    {
      icon: Lock,
      title: "Your documents stay private",
      body: "Case files, evidence and chat attachments sit in private storage. Links are generated on request and expire — nothing is left publicly reachable.",
    },
    {
      icon: BadgeCheck,
      title: "Payments are confirmed at the source",
      body: "Every payment is verified directly with the payment provider before it counts, so a payment cannot be faked from the browser.",
    },
    {
      icon: History,
      title: "Every step is on the record",
      body: "Created, signed, submitted, returned, accepted, heard — each action is written to the case timeline, so there is always an answer to what happened and when.",
    },
  ],
} as const;

export const FAQ = {
  eyebrow: "Questions",
  heading: "Before you sign up",
  items: [
    {
      q: "Do I still have to go to court?",
      a: "Yes. LawFlow handles everything before the courtroom — preparing the file, signing it, submitting it and tracking it. The hearing itself takes place physically, in front of a real judge, and you attend in person. LawFlow tells you exactly when and in which court room.",
    },
    {
      q: "How are advocates verified?",
      a: "An advocate cannot appear in the directory by signing up alone. They upload their law degree and their Bar Council licence card, and an administrator reviews both before approving them. The identity number is also read from the licence card itself and compared with the one entered, so the check is against the document rather than a self-declaration.",
    },
    {
      q: "What does it cost?",
      a: "Creating an account is free. You pay your advocate's fee — either in full or in installments with their own due dates — and LawFlow keeps a small platform commission from that payment, 10% by default. The split is recorded on every transaction, and you get a receipt each time you pay.",
    },
    {
      q: "Is my case information safe?",
      a: "Case documents, evidence and chat attachments are held in private storage and reached only through short-lived links. Access is limited by role, so a registrar sees only the cases submitted to their own tehsil, and every action on a case is recorded in an audit timeline.",
    },
    {
      q: "What kinds of cases can I bring?",
      a: "Ten matters across civil and family law — recovery of money, permanent injunction, declaration, specific performance and possession of property on the civil side; Khula, maintenance, recovery of dowry articles, custody of minors and restitution of conjugal rights on the family side. Anything outside those is not supported today.",
    },
    {
      q: "What if the registrar returns my case?",
      a: "The registrar returns it with written remarks explaining what needs fixing. It lands back with your advocate as a returned case, they make the corrections, and resubmit — you can see the whole exchange from your dashboard.",
    },
  ],
} as const;

export const FINAL_CTA = {
  heading: "Start where you are",
  lede: "Whether you need representation or you provide it, the first step takes a minute.",
  doors: [
    {
      icon: Users,
      title: "I need a lawyer",
      body: "Create a free account, browse verified advocates and start a conversation.",
      cta: "Create an account",
    },
    {
      icon: Scale,
      title: "I am an advocate",
      body: "Register with your degree and Bar Council licence to join the directory.",
      cta: "Join as an advocate",
    },
  ],
} as const;

export const FOOTER = {
  tagline:
    "Preparing, signing, submitting and tracking court cases for Pakistan's civil and family courts.",
  columns: [
    {
      title: "Product",
      links: [
        { href: "#what-is", label: "What it is" },
        { href: "#how-it-works", label: "How it works" },
        { href: "#roles", label: "Who it's for" },
        { href: "#case-types", label: "Case types" },
      ],
    },
    {
      title: "Learn more",
      links: [
        { href: "#difference", label: "What makes it different" },
        { href: "#trust", label: "Trust & security" },
        { href: "#faq", label: "FAQ" },
      ],
    },
  ],
  note: "LawFlow is an independent platform. It is not affiliated with, or endorsed by, any government department or court.",
  copyright: "© 2026 LawFlow",
  contactLabel: "Contact support",
  contactEmail: "lawflowadmin@gmail.com",
} as const;
