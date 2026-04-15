import { BlogItem, CategoryItem, CompanyCard, FAQItem, Job, NavItem, Testimonial } from "@/lib/types";

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Jobs", href: "/jobs" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" }
];

export const jobs: Job[] = [
  {
    id: "1",
    slug: "corporate-solutions-executive",
    title: "Corporate Solutions Executive",
    company: "Leffler and Sons",
    category: "Commerce",
    schedule: "Full time",
    salary: "$40000-$42000",
    location: "New-York, USA",
    postedAgo: "10 min ago",
    color: "from-orange-500 via-blue-500 to-pink-500",
    shortDescription: "Lead strategic partnerships and commercial planning for enterprise accounts.",
    description: [
      "Nunc sed a nisl purus. Nibh dis faucibus proin lacus tristique. Sit congue non vitae odio sit erat in. Felis eu ultrices a sed massa.",
      "Et nunc ut tempus duis nisl sed massa. Ornare varius faucibus nisi vitae vitae cras ornare. Cras facilisis dignissim augue lorem amet."
    ],
    responsibilities: [
      "Et nunc ut tempus duis nisl sed massa. Ornare varius faucibus nisi vitae vitae cras ornare.",
      "Cras facilisis dignissim augue lorem amet adipiscing cursus fames mauris.",
      "Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae.",
      "Quisque tincidunt metus lectus porta eget blandit euismod sem nunc."
    ],
    skills: [
      "Et nunc ut tempus duis nisl sed massa. Ornare varius faucibus nisi vitae cras ornare.",
      "Tortor amet porta proin in. Orci imperdiet nisi dignissim pellentesque morbi vitae.",
      "Quisque tincidunt metus lectus porta eget blandit euismod sem nunc."
    ],
    tags: ["Full time", "Commerce", "New - York", "Corporate", "Location"],
    overview: [
      { label: "Job Title", value: "Corporate Solutions Executive" },
      { label: "Job Type", value: "Full Time" },
      { label: "Category", value: "Commerce" },
      { label: "Experience", value: "5 Years" },
      { label: "Degree", value: "Master" },
      { label: "Offered Salary", value: "$40000-$42000" },
      { label: "Location", value: "New-York, USA" }
    ]
  },
  {
    id: "2",
    slug: "forward-security-director",
    title: "Forward Security Director",
    company: "Bauch, Schuppe and Schulist Co",
    category: "Hotels & Tourism",
    schedule: "Full time",
    salary: "$40000-$42000",
    location: "New-York, USA",
    postedAgo: "10 min ago",
    color: "from-pink-500 via-yellow-500 to-cyan-500",
    shortDescription: "Coordinate regional security operations and compliance programs across hospitality teams.",
    description: ["At eu lobortis pretium tincidunt amet lacus ut aenean aliquet.", "Leo sagittis consectetur diam morbi erat aenean."],
    responsibilities: ["Develop security procedures.", "Collaborate with legal teams.", "Lead incident response reviews."],
    skills: ["Compliance knowledge", "Distributed operations", "Executive communication"],
    tags: ["Hotels", "Security", "Operations"],
    overview: [
      { label: "Job Title", value: "Forward Security Director" },
      { label: "Job Type", value: "Full Time" },
      { label: "Category", value: "Hotels & Tourism" },
      { label: "Experience", value: "6 Years" },
      { label: "Degree", value: "Bachelor" },
      { label: "Offered Salary", value: "$40000-$42000" },
      { label: "Location", value: "New-York, USA" }
    ]
  },
  {
    id: "3",
    slug: "regional-creative-facilitator",
    title: "Regional Creative Facilitator",
    company: "Wisozk - Becker Co",
    category: "Media",
    schedule: "Part time",
    salary: "$28000-$32000",
    location: "Los-Angeles, USA",
    postedAgo: "12 min ago",
    color: "from-orange-500 via-lime-500 to-sky-500",
    shortDescription: "Support creative production workflows and campaign collaboration across regional teams.",
    description: ["Creative production coordination for distributed brand campaigns."],
    responsibilities: ["Guide campaign reviews.", "Coordinate vendor timelines.", "Maintain approvals."],
    skills: ["Campaign ops", "Presentation skills", "Stakeholder management"],
    tags: ["Media", "Part time", "Creative"],
    overview: [
      { label: "Job Title", value: "Regional Creative Facilitator" },
      { label: "Job Type", value: "Part Time" },
      { label: "Category", value: "Media" },
      { label: "Experience", value: "3 Years" },
      { label: "Degree", value: "Bachelor" },
      { label: "Offered Salary", value: "$28000-$32000" },
      { label: "Location", value: "Los-Angeles, USA" }
    ]
  },
  {
    id: "4",
    slug: "internal-integration-planner",
    title: "Internal Integration Planner",
    company: "Mraz, Quigley and Feest Inc.",
    category: "Construction",
    schedule: "Full time",
    salary: "$48000-$50000",
    location: "Texas, USA",
    postedAgo: "15 min ago",
    color: "from-indigo-600 via-sky-500 to-lime-400",
    shortDescription: "Plan rollout schedules and operational integration checkpoints for field programs.",
    description: ["Operational integration planning for large-scale construction programs."],
    responsibilities: ["Own workback schedules.", "Coordinate field teams.", "Report dependencies."],
    skills: ["Program planning", "Cross-team communication", "PM tooling"],
    tags: ["Construction", "Planning", "Full time"],
    overview: [
      { label: "Job Title", value: "Internal Integration Planner" },
      { label: "Job Type", value: "Full Time" },
      { label: "Category", value: "Construction" },
      { label: "Experience", value: "4 Years" },
      { label: "Degree", value: "Bachelor" },
      { label: "Offered Salary", value: "$48000-$50000" },
      { label: "Location", value: "Texas, USA" }
    ]
  },
  {
    id: "5",
    slug: "district-intranet-director",
    title: "District Intranet Director",
    company: "VonRueden - Weber Co",
    category: "Commerce",
    schedule: "Full time",
    salary: "$42000-$48000",
    location: "Florida, USA",
    postedAgo: "24 min ago",
    color: "from-fuchsia-600 via-orange-500 to-cyan-500",
    shortDescription: "Oversee internal communications platform strategy and content governance across district teams.",
    description: ["Lead intranet strategy and governance for distributed commerce operations."],
    responsibilities: ["Own internal platform roadmap.", "Manage knowledge architecture.", "Partner with HR and IT."],
    skills: ["Content systems", "Internal comms", "Governance"],
    tags: ["Commerce", "Intranet", "Director"],
    overview: [
      { label: "Job Title", value: "District Intranet Director" },
      { label: "Job Type", value: "Full Time" },
      { label: "Category", value: "Commerce" },
      { label: "Experience", value: "5 Years" },
      { label: "Degree", value: "Bachelor" },
      { label: "Offered Salary", value: "$42000-$48000" },
      { label: "Location", value: "Florida, USA" }
    ]
  },
  {
    id: "6",
    slug: "corporate-tactics-facilitator",
    title: "Corporate Tactics Facilitator",
    company: "Cormier, Turner and Flatley Inc",
    category: "Commerce",
    schedule: "Full time",
    salary: "$38000-$40000",
    location: "Boston, USA",
    postedAgo: "26 min ago",
    color: "from-amber-500 via-emerald-500 to-sky-500",
    shortDescription: "Support leadership planning sessions, communication cadence, and internal enablement.",
    description: ["Facilitate planning processes and meeting rhythms for commerce teams."],
    responsibilities: ["Run cadence ops.", "Capture action items.", "Support leadership workshops."],
    skills: ["Facilitation", "Communication", "Execution follow-through"],
    tags: ["Commerce", "Strategy", "Facilitator"],
    overview: [
      { label: "Job Title", value: "Corporate Tactics Facilitator" },
      { label: "Job Type", value: "Full Time" },
      { label: "Category", value: "Commerce" },
      { label: "Experience", value: "4 Years" },
      { label: "Degree", value: "Bachelor" },
      { label: "Offered Salary", value: "$38000-$40000" },
      { label: "Location", value: "Boston, USA" }
    ]
  },
  {
    id: "7",
    slug: "forward-accounts-consultant",
    title: "Forward Accounts Consultant",
    company: "Miller Group",
    category: "Financial services",
    schedule: "Full time",
    salary: "$45000-$48000",
    location: "Boston, USA",
    postedAgo: "30 min ago",
    color: "from-yellow-400 via-red-500 to-pink-600",
    shortDescription: "Advise client accounts, retention strategies, and growth reporting for finance clients.",
    description: ["Client account consulting for financial services partners."],
    responsibilities: ["Review account performance.", "Support retention planning.", "Prepare reporting updates."],
    skills: ["Client success", "Financial reporting", "Communication"],
    tags: ["Finance", "Consulting", "Full time"],
    overview: [
      { label: "Job Title", value: "Forward Accounts Consultant" },
      { label: "Job Type", value: "Full Time" },
      { label: "Category", value: "Financial Services" },
      { label: "Experience", value: "3 Years" },
      { label: "Degree", value: "Bachelor" },
      { label: "Offered Salary", value: "$45000-$48000" },
      { label: "Location", value: "Boston, USA" }
    ]
  }
];

export const categories: CategoryItem[] = [
  { title: "Agriculture", count: "1254 jobs" },
  { title: "Metal Production", count: "816 jobs" },
  { title: "Commerce", count: "2082 jobs" },
  { title: "Construction", count: "1520 jobs" },
  { title: "Hotels & Tourism", count: "1022 jobs" },
  { title: "Education", count: "1496 jobs" },
  { title: "Financial Services", count: "1529 jobs" },
  { title: "Transport", count: "1244 jobs" }
];

export const testimonials: Testimonial[] = [
  { name: "Marco Kihn", role: "Happy Client", title: "Amazing services", quote: "Metus faucibus sed turpis lectus feugiat tincidunt. Rhoncus sed tristique in dolor." },
  { name: "Kristin Hester", role: "Happy Client", title: "Everything simple", quote: "Mus etiam et vestibulum venenatis viverra ut. Elit morbi bibendum ullamcorper augue faucibus." },
  { name: "Zion Cisneros", role: "Happy Client", title: "Awesome, thank you!", quote: "Rhoncus sed tristique in dolor. Mus etiam et vestibulum venenatis viverra ut." }
];

export const blogs: BlogItem[] = [
  {
    type: "News",
    date: "30 March 2024",
    title: "Revitalizing Workplace Morale: Innovative Tactics For Boosting Employee Engagement In 2024",
    excerpt: "Actionable strategies for companies that want more engaged, resilient teams.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    type: "Blog",
    date: "30 March 2024",
    title: "How To Avoid The Top Six Most Common Job Interview Mistakes",
    excerpt: "Practical advice job seekers can use before the next interview round.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
  }
];

export const topCompanies: CompanyCard[] = [
  { name: "Instagram", openJobs: "8 open jobs", description: "Elit velit mauris aliquam est diam. Leo sagittis consectetur diam morbi erat." },
  { name: "Tesla", openJobs: "18 open jobs", description: "At pellentesque amet odio cras imperdiet nisl. Ac magna aliquet massa leo." },
  { name: "McDonald’s", openJobs: "12 open jobs", description: "Odio aliquet tellus tellus maecenas. Faucibus in viverra venenatis phasellus." },
  { name: "Apple", openJobs: "9 open jobs", description: "Et odio sem tellus ultrices posuere consequat. Tristique nascetur sapien." }
];

export const faqs: FAQItem[] = [
  { question: "Can I upload a CV?", answer: "Yes. The flow is designed so candidates can attach resumes and get matched faster." },
  { question: "How long will the recruitment process take?", answer: "Most featured roles move from application to first response within 3 to 7 business days." },
  { question: "Do you cover full-time and freelance opportunities?", answer: "Yes. The jobs listing mixes full-time, part-time, freelance, and seasonal opportunities." },
  { question: "What does the recruitment and selection process involve?", answer: "Discovery, screening, interview coordination, and offer support are all represented in the platform flow." },
  { question: "Can I receive notifications for my future jobs that may interest me?", answer: "Yes. Newsletter and saved-job patterns are included so the design feels ready for future integrations." }
];

export const partnerLogos = ["Spotify", "Slack", "Adobe", "asana", "Linear"];

export const footerGroups = {
  company: ["About Us", "Our Team", "Partners", "For Candidates", "For Employers"],
  categories: ["Telecommunications", "Hotels & Tourism", "Construction", "Education", "Financial Services"]
};

export const aboutStats = [
  { value: "12k+", label: "Clients worldwide" },
  { value: "20k+", label: "Active resume" },
  { value: "18k+", label: "Companies" }
];

export const aboutFeatures = [
  "Career-focused support for job seekers and employers",
  "Targeted talent matching for teams that need speed",
  "Process transparency from application to hire",
  "Adaptive hiring workflows for modern companies"
];

export const contactCards = [
  { title: "Call for inquiry", detail: "+257 388-6895" },
  { title: "Send us email", detail: "kamrulis@sglobal.net" },
  { title: "Opening hours", detail: "Mon - Fri: 10AM - 10PM" },
  { title: "Office", detail: "19 North Road Piscataway, NY 08854" }
];
