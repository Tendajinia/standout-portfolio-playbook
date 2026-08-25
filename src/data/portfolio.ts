export const profile = {
  name: "Deepshikha Shah",
  role: "Data Scientist · Founder · Digital Strategy",
  location: "Lalitpur, Nepal — working globally",
  email: "deepshikha.kenya@gmail.com",
  phone: "+977 974 746 1891",
  linkedin: "https://www.linkedin.com/in/deepshikhashah/",
  x: "https://x.com/onchainlayla",
  tagline:
    "I turn data, digital systems, and community into measurable public impact.",
  intro:
    "Incoming data scientist and founder working at the intersection of public health, digital strategy, and emerging technology. I have built dashboards for health ministries, run national research studies, led grassroots blockchain education across Africa, and grown audiences for the UN.",
};

export const stats = [
  { value: "4", label: "Countries worked in" },
  { value: "97", label: "NGOs in national study" },
  { value: "5→30%", label: "Web traffic from social, UN RCO" },
  { value: "35+", label: "Professional certifications" },
];

export const aboutParagraphs = [
  "I read Politics with Applied Computing at the University of Buckingham, then spent the years since proving that the two belong together. Whether I am advising a health ministry on interoperability or helping a small farmholder find a market, the method is the same: find the evidence, design the system, and bring people with you.",
  "My work has spanned the United Nations, IOM, the Clinton Health Access Initiative, UNDP Kenya, and my own think tank in Eswatini. I am currently completing a postgraduate certificate in Data, Economics, and Design of Policy with MIT Professional Education, and I build in the open — dashboards, research frameworks, and Web3 communities.",
  "What clients and teams tend to say about working with me: strategically curious, unusually good at translating high-level goals into steps someone can actually take on Monday morning, and genuinely warm in a room full of stakeholders.",
];

export const focusAreas = [
  {
    title: "Data & Analytics",
    detail:
      "Descriptive statistics, time-series forecasting, dashboards and data warehouse architecture. R, SQL, BigQuery, Tableau, DHIS2.",
  },
  {
    title: "Digital & Health Systems Strategy",
    detail:
      "eGovernment strategy, interoperability standards, secure system migration, and AI/ML frameworks for public health.",
  },
  {
    title: "Growth & Partnerships",
    detail:
      "Business development, sponsorship and media sales, stakeholder engagement with CEOs, ministries, and policymakers.",
  },
  {
    title: "Communications & Community",
    detail:
      "Campaign strategy, policy-facing writing, podcasting, and grassroots programme design across Africa and Asia.",
  },
];

export type Project = {
  title: string;
  org: string;
  period: string;
  summary: string;
  outcomes: string[];
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "National Digital Health Systems Strategy",
    org: "Clinton Health Access Initiative",
    period: "2025",
    summary:
      "Independent consultant modernising Eswatini's digital government strategy with a health-systems lens, from national standards to the data centre migration itself.",
    outcomes: [
      "Refreshed the 2017 eGovernment strategy and aligned it with the GIYH initiative",
      "Built the technical use case for migrating Ministry of Health systems to the RSTP data centre",
      "Designed live dashboards and architectural recommendations for a national health data warehouse",
      "Developed a big data, machine learning, and AI framework for public health decision-making",
    ],
    tags: ["Health systems", "Data architecture", "Dashboards", "AI/ML"],
  },
  {
    title: "WorkWise Eswatini",
    org: "Founder & Community Engagement Specialist",
    period: "2023 — 2026",
    summary:
      "A think tank and podcast tackling brain drain and youth unemployment by making Eswatini's education, entrepreneurship, and employment pathways visible to the people who need them.",
    outcomes: [
      "Partnered with UNESWA radio, YouthConnektAfrica, and Frontiers Market Institute to launch the platform",
      "Brought learning and TVET programmes to local schools, churches, and orphanages",
      "Supported small farmholder entrepreneurship and livelihood protection",
      "Ran digital, AI, and Web3 literacy programming across the country",
    ],
    tags: ["Founder", "Youth employment", "Podcasting", "Partnerships"],
  },
  {
    title: "ETHEswatini",
    org: "ETHRoots Africa — Project Lead",
    period: "2025 — 2026",
    summary:
      "Building Eswatini's on-ramp to Ethereum and open-source protocols through workshops, hackathons, and fireside chats, connected to teams across the continent.",
    outcomes: [
      "Designed and delivered grassroots blockchain education initiatives",
      "Led cross-border collaboration with ETHRoots teams in Kenya, Nigeria, and Tunisia",
      "Mobilised local youth and developer communities around open protocols",
      "Integrated blockchain education into wider development goals via local partnerships",
    ],
    tags: ["Web3", "Community", "Education", "Cross-border"],
  },
  {
    title: "Financial Management Framework for NGOs",
    org: "Groening & Associates — Research Assistant",
    period: "2025",
    summary:
      "A national study of donor fund management and financial sustainability across 97 national and international NGOs in Eswatini.",
    outcomes: [
      "Designed and ran surveys, interviews, and stakeholder consultations",
      "Cleaned and analysed quantitative and qualitative data to surface sector-wide trends",
      "Researched governance and accountability mechanisms shaping funding effectiveness",
      "Co-developed a framework to improve disbursement, compliance, and transparency",
    ],
    tags: ["Research", "Mixed methods", "Governance", "Finance"],
  },
  {
    title: "Africa Centre of Competence for Digital & AI Skilling",
    org: "UNDP Kenya — Advocate",
    period: "2024",
    summary:
      "Campaign advocacy for digital and AI literacy across the continent, from content strategy to panel appearances.",
    outcomes: [
      "Crafted platform-specific content and visuals for digital and AI skilling",
      "Ran daily posting, engagement, and hashtag campaigns to lift visibility",
      "Panelist on 'Broadening Our Horizons: Busting myths about digital and AI skilling'",
      "Used analytics to iterate content strategy and audience engagement",
    ],
    tags: ["Advocacy", "AI literacy", "Content strategy", "Analytics"],
  },
  {
    title: "RCO 2.0 — Communications & Data Management",
    org: "UN Resident Coordinator's Office, Eswatini",
    period: "2023",
    summary:
      "Six months inside the UN's country coordination office, improving how the office told its story and managed its data.",
    outcomes: [
      "Grew web traffic from social campaigns from 5% to 30%",
      "Introduced Gantt-chart project management into office workflow as part of the RCO 2.0 reform",
      "Drove adoption of the UN Humanitarian Booking Hub by two additional multilateral organisations",
      "Collected human-interest stories and data for the Annual One UN Results Report 2022",
    ],
    tags: ["UN", "Data management", "Comms", "Process design"],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  org: string;
  impact: string;
};

export const testimonials: Testimonial[] = [
  {
    impact: "Connecting national health systems to regional opportunity",
    quote:
      "She served as a dynamic liaison between the Ministry of Health of Eswatini, CHAI Eswatini and the Africa Centre of Competence for Digital and AI Skilling based in Kenya. Her efforts have been instrumental in connecting our national teams to regionally significant opportunities in digital transformation and capacity building… What stands out most is her strategic curiosity paired with executional excellence.",
    name: "Qhubekani (Que) Mpala",
    title: "Senior Manager, Digital Health Systems",
    org: "Clinton Health Access Initiative, Eswatini",
  },
  {
    impact: "Data management and reporting at the UN",
    quote:
      "She contributed extensively in the UNINFO workshop training for staff… Alongside her dedication to tasks, she also taught herself data visualization skills on Tableau and commenced working towards a Google Data Analytics certificate to understand data management better. Her technical skills were also evinced through her suggestions of better managerial practices, recorded in the internal report of RCO 2.0.",
    name: "Zandile Simelane",
    title: "Development Coordination Officer, Data Management & Results",
    org: "UN Resident Coordinator's Office, Eswatini",
  },
  {
    impact: "Initiative that creates value on day one",
    quote:
      "Deepshikha has an uncanny ability to figure out how to create value anytime she enters a situation… She suggested and incorporated project management tools at the workplace, such as Gantt Charts, to define and trace the progress of planning, deadlines, and accountability processes… She showed good teamwork, strong dedication to tasks, and an exceptional ability to lead, organize, network, and bring products to market.",
    name: "Sibusiso Mngadi",
    title: "Head of Programme Communications & Advocacy",
    org: "UN Resident Coordinator's Office, Eswatini",
  },
];

export const skillGroups = [
  {
    label: "Data & Code",
    items: ["R", "SQL", "Google BigQuery", "C", "Solidity", "Tableau", "DHIS2", "Excel"],
  },
  {
    label: "Methods",
    items: [
      "Descriptive statistics",
      "Time-series forecasting",
      "Randomized evaluations",
      "Mixed-methods research",
      "M&E",
    ],
  },
  {
    label: "Operations",
    items: ["Procurement", "Warehousing", "Fleet management", "Asset management", "Sage One", "TaxEase"],
  },
  {
    label: "Tools",
    items: ["Notion", "Canva", "Mailchimp", "Hardhat", "Ethers.js"],
  },
];

export const credentials = [
  { org: "MIT Professional Education", name: "PG Certificate — Data, Economics & Design of Policy" },
  { org: "Google", name: "Google Data Analytics Professional Certificate" },
  { org: "Encode Club", name: "EVM Bootcamp — Solidity & dApp development" },
  { org: "INSEAD", name: "Web3 and Blockchain Fundamentals" },
  { org: "LSE", name: "Data Analysis for Management" },
  { org: "University of Pennsylvania", name: "Social Impact Strategy" },
  { org: "Washington University in St. Louis", name: "Data for Social Impact" },
  { org: "UC Davis", name: "Fundamentals of Visualization with Tableau" },
];
