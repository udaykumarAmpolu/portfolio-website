export const profile = {
  name: "Uday Kumar Ampolu",
  role: "Staff Software Engineer",
  blurb:
    "I build Scala backend systems for application security — correlating findings, triaging risk, and shipping the workflows enterprises actually run.",
  email: "udaykumar.ampolu@gmail.com",
  location: "Bengaluru, Karnataka, India",
  resume: "/Uday_Ampolu_Staff_Engineer_Resume.pdf",
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/udaykumarAmpolu",
      label: "GitHub (opens in a new tab)",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/udaykumar-ampolu",
      label: "LinkedIn (opens in a new tab)",
    },
    {
      name: "Email",
      href: "mailto:udaykumar.ampolu@gmail.com",
      label: "Email",
    },
  ],
};

export const experience = [
  {
    range: "2022 — Present",
    title: "Staff Software Engineer",
    company: "Black Duck",
    href: "https://www.blackduck.com",
    previous: ["formerly Synopsys"],
    summary:
      "Three years on Code Dx, Black Duck’s risk platform: 15+ SAST, DAST, and SCA connectors feeding a single correlation engine. Designed and shipped a multi-level finding-triage approval flow in Play, Akka, and Cats so enterprise customers can run vulnerability approvals end to end. Wrote production migrations over millions of finding records with no downtime, and lead a team of five through reviews and knowledge transfer.",
    tags: ["Scala", "Play", "Akka", "Cats", "ASPM", "SAST/DAST/SCA"],
  },
  {
    range: "2019 — 2022",
    title: "Software Developer",
    company: "IooLabs",
    href: "#",
    previous: [] as string[],
    summary:
      "Designed the Scala service architecture for Freedops, a debt-settlement lead and case platform. Built an internal ERP for employee records and operations, plus a loan engine for EMI, tenure, and credit-score eligibility. Shipped JSON/XML REST APIs, automated production data jobs, and owned git branching and deploys for a team of ten.",
    tags: ["Scala", "REST", "MongoDB", "MySQL"],
  },
];

export const projects = [
  {
    title: "Code Dx tool connectors",
    year: "2022",
    featured: true,
    href: "https://www.blackduck.com",
    summary:
      "Integrated 15+ third-party SAST, DAST, and SCA tools into Code Dx, normalizing findings into one correlation model so security teams can see risk in a single place.",
    tags: ["Scala", "SARIF", "OWASP", "CVE"],
    meta: "15+ connectors",
    accent: "#2dd4bf",
  },
  {
    title: "Finding-triage approval system",
    year: "2023",
    featured: true,
    href: "https://www.blackduck.com",
    summary:
      "Multi-level approval workflows for vulnerability triage. Built with Play, Akka, and Cats so enterprise customers can move a finding from detection to signed-off exception without leaving the platform.",
    tags: ["Play", "Akka", "Cats", "fs2"],
    meta: "Enterprise workflows",
    accent: "#38bdf8",
  },
  {
    title: "Freedops",
    year: "2019",
    featured: true,
    href: "#",
    summary:
      "Core Scala services for a debt-settlement lead and case management platform, including the APIs that connected the product to its consumers.",
    tags: ["Scala", "REST", "JSON/XML"],
    meta: "IooLabs",
    accent: "#818cf8",
  },
  {
    title: "Loan calculation engine",
    year: "2020",
    featured: true,
    href: "#",
    summary:
      "EMI and tenure calculation with eligibility checks against applicant credit score, used inside the Freedops underwriting flow.",
    tags: ["Scala", "REST"],
    meta: "",
    accent: "#f59e0b",
  },
  {
    title: "Internal ERP",
    year: "2021",
    featured: false,
    href: "#",
    summary:
      "Employee records and day-to-day operations for IooLabs, plus automation of production data jobs that used to be done by hand.",
    tags: ["Scala", "MySQL"],
    meta: "IooLabs",
    accent: "#fb7185",
  },
];
