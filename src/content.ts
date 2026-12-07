export interface ImageAsset {
  src: string;
  alt: string;
}

export interface CaseFile {
  id: string;
  number: string;
  title: string;
  timeframe: string;
  headline: string;
  metricValue: string;
  metricLabel: string;
  steps: [string, string, string];
  honestyNote: string;
  proofLink: string;
  proofLabel: string;
  images: ImageAsset[];
  isPausedCase?: boolean;
  teaserAnswer?: string;
}

export interface BriefCard {
  id: number;
  label: string;
  title: string;
  summary?: string;
  x?: string;
  y?: string;
  z?: string;
  principles?: string[];
}

export const content = {
  person: {
    greeting: "Hello, I'm",
    fullName: "Shaik Affan",
    shortName: "Affan",
    roleSubtitle: "FOUNDER'S OFFICE CANDIDATE",
    basedIn: "Based in Hyderabad",
    origin: "Pileru, Andhra Pradesh",
    education: "BBA (CGPA 8.18), C.N.R Arts and Science Degree College",
    languages: ["Telugu (fluent)", "Hindi", "Urdu", "English"],
    tagline: "Test first. Build second.",
  },

  nav: {
    brand: "Affan",
    proofLabel: "Proof",
    briefButtonShort: "3-min brief",
    briefButtonFull: "Short on time? Read the 3-minute version.",
  },

  hero: {
    hookLine: "I find out what's real before you spend months building it.",
    teaserLine:
      "Three case files below. One I paused when the data said stop. Can you spot which?",
    primaryCta: "See the proof",
    secondaryCta: "Short on time? Read the 3-minute version.",
    secondaryCtaShort: "Read the 3-minute version",
    proofStubLabel: "Case files 01–03 below (Stage 2)",
  },

  casesSection: {
    eyebrow: "CASE FILES",
    heading: "Three builds. Scroll to unlock each file.",
    sealedBadge: "Sealed",
    unlockedBadge: "Unlocked",
    pausedBadge: "Paused by data",
    teaserAnswerLabel: "Teaser answer",
    stepPrefix: "Step",
    honestyLabel: "Honesty note",
  },

  contact: {
    closingTitle: "Want to talk?",
    email: "affanshaik536@gmail.com",
    linkedin: "https://www.linkedin.com/in/shaikaffan/",
    resume: "",
  },

  images: {
    heroPortrait: {
      src: "/images/affan-hero-cutout.png",
      alt: "Portrait of Affan",
    },
    secondPhoto: {
      src: "/images/affan-02.jpg",
      alt: "Affan, Founder's Office candidate",
    },
    case01Photos: [
      {
        src: "/images/h1.jpg",
        alt: "Community healthcare project, photo 1 of 5",
      },
      {
        src: "/images/h2.jpg",
        alt: "Community healthcare project, photo 2 of 5",
      },
      {
        src: "/images/h3.jpg",
        alt: "Community healthcare project, photo 3 of 5",
      },
      {
        src: "/images/h4.jpg",
        alt: "Community healthcare project, photo 4 of 5",
      },
      {
        src: "/images/h5.jpg",
        alt: "Community healthcare project, photo 5 of 5",
      },
    ] as ImageAsset[],
  },

  cases: [
    {
      id: "case-01",
      number: "Case 01",
      title: "Community Healthcare",
      timeframe: "Sept to Oct 2023",
      headline: "Cut reporting friction by automating and centralising the reporting ",
      metricValue: "10 to 8 min",
      metricLabel: "About 10 to 8 minutes per reporting cycle",
      steps: [
        "Led the college initiative team.",
        "Designed one shared reporting template.",
        "Documented work in a team memo; data stayed on the government portal under a formal agreement.",
      ],
      honestyNote:
        "Time reduction is an estimate (about 10 to 8 minutes per cycle). Data remained on the government portal under a formal agreement.",
      proofLink: "",
      proofLabel: "View live proof",
      images: [
        {
          src: "/images/h1.jpg",
          alt: "Community healthcare project, photo 1 of 5",
        },
        {
          src: "/images/h2.jpg",
          alt: "Community healthcare project, photo 2 of 5",
        },
        {
          src: "/images/h3.jpg",
          alt: "Community healthcare project, photo 3 of 5",
        },
        {
          src: "/images/h4.jpg",
          alt: "Community healthcare project, photo 4 of 5",
        },
        {
          src: "/images/h5.jpg",
          alt: "Community healthcare project, photo 5 of 5",
        },
      ],
    },
    {
      id: "case-02",
      number: "Case 02",
      title: "Local Market",
      timeframe: "Since 2024",
      headline: "Farmer price community tested before building",
      metricValue: "551",
      metricLabel: "Members receiving daily prices in one template",
      steps: [
        "Owned vision, strategy and client conversations (friend runs execution).",
        "Argued for WhatsApp-first testing; called 4 nurseries and all doubted farmers would use a website.",
        "Live website has about 10 products, 20 to 30 visitors, and no revenue.",
      ],
      honestyNote:
        "4 nurseries doubting a website is logged as a growth failure. Website currently has 20 to 30 visitors and no revenue.",
      proofLink: "https://attendence-backend-c50y.onrender.com/home.html",
      proofLabel: "View live proof",
      images: [],
    },
    {
      id: "case-03",
      number: "Case 03",
      title: "Feesly",
      timeframe: "Paused",
      headline: "Fee-tracking app for tutors — paused when data said stop",
      metricValue: "10 to 4 to 1",
      metricLabel: "10 teachers pitched, 4 interested, 1 active user (free plan)",
      steps: [
        "Built a working fee-tracking app for tutors.",
        "Pitched 10 teachers in person; 4 were interested and 1 stayed active on the free plan.",
        "Teachers said they have few students and negotiate fees, so I paused it.",
      ],
      honestyNote: "It is an honest decision, not a product win.",
      proofLink: "https://tutiontracker-4e4r.vercel.app/",
      proofLabel: "View live proof",
      images: [],
      isPausedCase: true,
      teaserAnswer:
        "This is the one I paused. 10 teachers pitched, 4 interested, 1 active user on the free plan — teachers have few students and negotiate fees, so I stopped instead of sinking months.",
    },
  ] as CaseFile[],

  statsBand: [
    {
      value: "10 to 8 min",
      label: "ASHA reporting cycle (about 10 to 8 min)",
    },
    {
      value: "551",
      label: "Farmer price community members since 2024",
    },
    {
      value: "10 to 4 to 1",
      label: "Feesly: pitched, interested, free active user",
    },
    {
      value: "about 700",
      label: "Pileru outreach attendance (about 100 approached personally)",
    },
  ],

  processRow: [
    "Test before building",
    "Own the part you can measure",
    "Report failures honestly",
  ],

  alsoLine: {
    tcs: "TCS Process Associate (Feb 2026 to Sep 2026): QA score 100%, productivity 130% of target.",
    meezban: "Meezban family restaurant (Feb to Jun 2022), bootstrapped.",
    outreach:
      "Student outreach event in Pileru (2024): about 700 total attendance (about 100 approached by Affan personally, an estimate).",
    education: "BBA (CGPA 8.18), C.N.R Arts and Science Degree College.",
    languages: "Telugu (fluent), Hindi, Urdu, English.",
  },

  sectionsMeta: {
    statsEyebrow: "MEASURED NUMBERS",
    statsHeading: "Real numbers only.",
    processEyebrow: "HOW I WORK",
    processHeading: "Three habits across every build.",
    alsoEyebrow: "ALSO",
    alsoItems: [
      {
        label: "TCS Process Associate",
        detail: "Feb 2026 to Sep 2026 — QA score 100%, productivity 130% of target.",
      },
      {
        label: "Meezban family restaurant",
        detail: "Feb to Jun 2022 — bootstrapped.",
      },
      {
        label: "Education",
        detail: "BBA (CGPA 8.18), C.N.R Arts and Science Degree College.",
      },
      {
        label: "Languages",
        detail: "Telugu (fluent), Hindi, Urdu, English.",
      },
    ],
    closingEyebrow: "NEXT STEP",
    closingSubtitle:
      "Shaik Affan · Founder's Office Candidate · Based in Hyderabad.",
    backToTopLabel: "Back to top",
  },

  briefOverlay: {
    triggerLabel: "Short on time? Read the 3-minute version.",
    heading: "The 3-minute brief",
    closeLabel: "Close 3-minute brief",
    scrollHint: "Scroll vertically or use Previous / Next",
    xyzLabels: {
      x: "Accomplished (X)",
      y: "Measured by (Y)",
      z: "By doing (Z)",
    },
    cards: [
      {
        id: 1,
        label: "01 / Who",
        title: "Affan, Hyderabad",
        summary:
          "BBA (CGPA 8.18). Ex-TCS Process Associate (Feb to Sep 2026). Looking for a Founder's Office role.",
      },
      {
        id: 2,
        label: "02 / Healthcare",
        title: "Community Healthcare",
        x: "Cut reporting friction for ASHA health workers.",
        y: "About 10 to 8 minutes per cycle.",
        z: "Led the team (chosen by teammates), designed one shared template, documented it in a team memo.",
      },
      {
        id: 3,
        label: "03 / Local Market",
        title: "Local Market",
        x: "Built a 551-member farmer price community and tested before building.",
        y: "551 members, prices shared daily since 2024; 4 nurseries doubted a website (a logged growth failure); website 20 to 30 visitors, no revenue.",
        z: "Owned vision, strategy and client conversations (my friend runs execution); argued for WhatsApp-first.",
      },
      {
        id: 4,
        label: "04 / Feesly",
        title: "Feesly",
        x: "Tested whether tutors needed a fee-tracking app, then paused it.",
        y: "10 pitched, 4 interested, 1 active user (free plan).",
        z: "Built a working app, met teachers in person, paused instead of sinking months.",
      },
      {
        id: 5,
        label: "05 / Outreach",
        title: "Pileru outreach (2024)",
        x: "Took ownership of a school and its surrounding area for a student event.",
        y: "About 700 total attendance (about 100 approached by me, an estimate).",
        z: "Approached students face to face, on themes they related to.",
      },
      {
        id: 6,
        label: "06 / How I work & Contact",
        title: "How I work",
        principles: [
          "Test before building",
          "Own the part you can measure",
          "Report failures honestly",
        ],
      },
    ] as BriefCard[],
  },
} as const;
