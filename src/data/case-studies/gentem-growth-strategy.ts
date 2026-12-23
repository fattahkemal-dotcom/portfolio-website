// Case study content — "Turning Funnel Data into Acquisition Growth".
// Single edit point for this page, per PRD.md's rule that editable copy
// lives in data files, not components.
//
// Terminology fix (flagged by the client before publishing): the 112%
// figure is the "Total Contract" funnel stage's target achievement, so it
// is called that consistently here — never the vaguer "purchase target" —
// to avoid the ambiguity the client called out.
//
// 2026-12-23 update: the client's supplied monthly table gave real actual
// AND target cost-per-FPDP figures for all three months (previously only
// Nov/Jan were available, with Dec left `null` and a single flat target
// back-solved from two variance percentages). Replaced with the real
// per-month figures below — the target is NOT flat (2.72M/2.50M/2.72M),
// so a single reference line would have understated December's target.
// Efficiency = (target − actual) / target, rounded to 1 decimal, per the
// client's own formula. Four anonymized campaign/CRM screenshots (one
// Google Ads + Google CRM, one Meta Ads + Meta CRM) were also supplied —
// see `channels[].evidence` — and are placeholder-quality exports pending
// Kemal's approval to publish higher-resolution versions under the same
// filenames.

export const caseStudy = {
  slug: "gentem-digital-growth-strategy",
  meta: {
    title: "Turning Funnel Data into Acquisition Growth — Kemal",
    description:
      "Full-funnel acquisition case study across Google Ads and Meta Ads for Gentem Indonesia: funnel diagnostics, channel strategy, and the results.",
  },
  header: {
    kicker: "Project 01 / Growth Strategy",
    title: "Turning Funnel Data into Acquisition Growth",
    client: "Gentem Indonesia",
    role: "Digital Performance Marketing",
    duration: "Nov 2025 – Jan 2026",
    intro:
      "I managed full-funnel acquisition performance across Google Ads and Meta Ads, focusing on conversion bottlenecks, Total Contract targets, and customer acquisition cost.",
    stats: [
      { value: "112%", label: "Total Contract target achieved" },
      { value: "−18.2%", label: "Cost per FPDP, Nov–Jan" },
      { value: "IDR 397M", label: "Combined media investment*" },
      { value: "189", label: "Customers acquired across channels*" },
    ],
    statsFootnote:
      "*Google Ads and Meta Ads results reported separately; combined totals are calculated from those figures.",
  },
  sidebar: {
    client: "Gentem Indonesia",
    industry: "Education — performance marketing",
    role: "Senior Growth Performance",
    duration: "Nov 2025 – Jan 2026",
    stack: ["Google Ads", "Meta Ads", "Google Analytics", "Google Tag Manager"],
  },
  glossary: {
    fpdp: "FPDP — [Kemal: spell out the full term here before publishing]",
  },
  overview: {
    challenge:
      "Improve acquisition efficiency without losing sight of conversion quality across the funnel.",
    strategy: [
      "Monitor conversion performance from traffic to final purchase.",
      "Identify funnel bottlenecks and assess lead quality through downstream outcomes.",
      "Structure Google Search by keyword intent and Meta Ads by audience temperature.",
      "Optimize media allocation against CPA and Total Contract targets.",
    ],
    outcome:
      "Lower Cost per FPDP over three months and exceed the Total Contract target in January, reaching 112% achievement.",
  },
  funnel: {
    heading: "Funnel Target Achievement (%)",
    subheading: "Nov 2025 – Jan 2026 · Monthly achievement vs. target, by funnel stage",
    caption:
      "Each line is the stage's monthly result as a percentage of that stage's own target — not a stage-to-stage conversion rate.",
    months: ["Nov", "Dec", "Jan"],
    yMax: 120,
    yTicks: [0, 30, 60, 90, 120],
    referenceLine: { value: 100, label: "Target (100%)" },
    rows: [
      { label: "Top Funnel", values: [89.1, 72.5, 67.5], weight: "muted" as const },
      { label: "Middle Funnel", values: [83.0, 65.4, 62.0], weight: "muted" as const },
      { label: "Bottom Funnel", values: [97.1, 97.8, 97.0], weight: "normal" as const },
      { label: "Total Contract", values: [94.9, 96.4, 112.0], weight: "emphasis" as const },
    ],
    takeaway:
      "Total Contract target achievement rose to 112% in January, while top- and middle-funnel target achievement declined. The next optimization priority is improving upstream performance without compromising bottom-funnel results.",
  },
  costPerFpdp: {
    heading: "Cost per FPDP vs. Target",
    subheading: "Lower is better. Values in IDR millions.",
    months: ["Nov 2025", "Dec 2025", "Jan 2026"],
    yMax: 3.2,
    yTicks: [0, 0.8, 1.6, 2.4, 3.2],
    actual: [2.88, 2.67, 2.36],
    target: [2.72, 2.5, 2.72],
    referenceNote:
      "Target cost per FPDP from the client's monthly performance table. Efficiency = (target − actual) / target.",
    efficiencyRows: [
      { month: "Nov 2025", actual: "2,878,810", target: "2,720,588", efficiency: -5.8 },
      { month: "Dec 2025", actual: "2,672,786", target: "2,500,000", efficiency: -6.9 },
      { month: "Jan 2026", actual: "2,355,270", target: "2,721,519", efficiency: 13.5 },
    ],
    callouts: [
      { month: "November", value: "IDR 2.88M", delta: "5.8% above target cost" },
      { month: "January", value: "IDR 2.36M", delta: "13.5% below target cost" },
    ],
    takeaway:
      "Cost per FPDP decreased by approximately 18.2% from November to January. January was the first of these three months to beat the cost target — Rp366,249 under, alongside 112% Total Contract target achievement.",
  },
  channels: [
    {
      id: "google-ads",
      eyebrow: "Channel 01 / Google Search",
      title: "Capture Demand. Convert Intent.",
      intro:
        "Built a search campaign structure around user intent, from early-stage discovery to high-intent and branded searches.",
      stats: [
        { value: "IDR 162M", label: "Media investment" },
        { value: "83", label: "Customers acquired" },
        { value: "IDR 1.95M", label: "Cost per customer" },
        { value: "3%+", label: "CTR maintained" },
      ],
      architectureHeading: "Search Funnel Architecture",
      architecture: [
        {
          step: "01",
          stage: "Discovery",
          group: "Broad & Informational Keywords",
          note: "Capture early-stage demand and introduce the brand.",
        },
        {
          step: "02",
          stage: "Consideration",
          group: "High-Intent Keywords",
          note: "Reach users actively searching for relevant programs.",
        },
        {
          step: "03",
          stage: "Conversion",
          group: "Brand Keywords",
          note: "Convert existing brand demand into customer acquisition.",
        },
      ],
      priorities: [
        "Prioritize high-intent keywords based on conversion performance.",
        "Monitor Search Impression Share and lost impression share due to rank or budget.",
        "Refine bidding, keyword targeting, and budget allocation.",
      ],
      funnel: {
        title: "Acquisition Results — reported Google Ads campaign outcomes",
        stages: [
          { label: "Total contacts", value: 1409 },
          { label: "Qualified leads", value: 1111 },
          { label: "Opportunities", value: 215 },
          { label: "Customers", value: 83 },
        ],
        note: "Bars use total contacts as the reference. They are not stage-to-stage conversion rates.",
      },
      evidence: [
        {
          image: "google-ads" as const,
          alt: "Google Ads campaign report",
          title: "Search campaign diagnostics",
          body: "CTR, conversion rate, and impression-share loss by campaign — the metrics used to diagnose demand capture and auction constraints.",
        },
        {
          image: "google-crm" as const,
          alt: "Google Ads CRM report",
          title: "Downstream acquisition performance",
          body: "1,409 contacts → 1,111 leads → 215 opportunities → 83 customers. Cost per customer: IDR 1.95M.",
        },
      ],
    },
    {
      id: "meta-ads",
      eyebrow: "Channel 02 / Meta Ads",
      title: "Turn Attention into Acquisition",
      intro:
        "Designed a multi-stage advertising funnel that aligned audience intent, creative messaging, and conversion objectives.",
      stats: [
        { value: "IDR 235M", label: "Media investment" },
        { value: "106", label: "Customers acquired" },
        { value: "IDR 2.22M", label: "Cost per customer" },
        { value: "395", label: "Opportunities generated" },
      ],
      architectureHeading: "Audience & Creative Strategy",
      architecture: [
        {
          step: "01",
          stage: "Cold",
          group: "Prospecting",
          note: "Broad and interest-based audiences. Strong hooks and educational creatives to build reach and engagement.",
        },
        {
          step: "02",
          stage: "Warm",
          group: "Consideration",
          note: "Retarget ad engagers and landing-page visitors with relevant information to strengthen consideration.",
        },
        {
          step: "03",
          stage: "Hot",
          group: "Conversion",
          note: "Retarget high-intent audiences with clear value propositions, offers, and direct calls to action.",
        },
      ],
      priorities: [
        "Monitor CPM and CTR to assess reach efficiency and creative engagement.",
        "Track CPL and CPA to control acquisition costs.",
        "Evaluate audience progression and downstream conversion quality.",
      ],
      funnel: {
        title: "Acquisition Results — reported Meta Ads campaign outcomes",
        stages: [
          { label: "Total contacts", value: 1637 },
          { label: "Leads", value: 1125 },
          { label: "Opportunities", value: 395 },
          { label: "Customers", value: 106 },
        ],
        note: "Bars use total contacts as the reference. They are not stage-to-stage conversion rates.",
      },
      evidence: [
        {
          image: "meta-ads" as const,
          alt: "Meta Ads Manager campaign report",
          title: "Media and creative diagnostics",
          body: "Seven campaigns recorded 10.17M impressions, 1.84M reach, 0.93% link CTR, and 14.10% reported hook effectiveness.",
        },
        {
          image: "meta-crm" as const,
          alt: "Meta Ads CRM report",
          title: "Downstream acquisition performance",
          body: "1,637 contacts → 1,125 leads → 395 opportunities → 106 customers. Cost per customer: IDR 2.22M.",
        },
      ],
    },
  ],
  closing: {
    heading: "What the numbers tell us",
    takeaways: [
      {
        title: "Acquisition efficiency improved",
        note: "Cost per FPDP fell 18.2% between November 2025 and January 2026.",
      },
      {
        title: "Total Contract targets were exceeded",
        note: "January reached 112% of the Total Contract target, despite lower top- and middle-funnel target achievement.",
      },
      {
        title: "Channel strategy matched customer intent",
        note: "Google Search captured demand through keyword intent, while Meta Ads used audience segmentation and tailored creative messaging.",
      },
    ],
    sourcesNote:
      "Data: supplied internal monthly performance table and anonymized, approved campaign/CRM report screenshots. Channel screenshots use CRM cost per customer, not monthly cost per FPDP, kept deliberately separate; reporting-snapshot dates and cross-channel attribution were not supplied. Headline figures are rounded.",
  },
} as const;
