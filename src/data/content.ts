// Central content store for the single-page portfolio.
// English copy is calibrated — use verbatim, do not rewrite.

export const SHOW_PHOTO = true;

export const SITE = {
  title: "Yennyfer Pollock",
  role: "B2B Account Management · Latin America",
  description:
    "Bilingual B2B Account Manager focused on Latin America and the Caribbean. $26M+ in new business across Latin America, the Caribbean, EMEA and APAC.",
  author: "Yennyfer Pollock",
  url: "https://yenpoll.github.io",
  base: "/Yen_Portal",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "What I Do", href: "#what-i-do" },
  { label: "Results", href: "#results" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const CONTACT = {
  email: "yennyfer.pollock@outlook.com",
  emailHref: "mailto:yennyfer.pollock@outlook.com",
  resumeRequestHref:
    "mailto:yennyfer.pollock@outlook.com?subject=Resume%20request&body=Hello%20Yennyfer%2C%0A%0AI%20would%20like%20to%20request%20your%20resume.%20The%20role%20I%20am%20hiring%20for%20is%3A%0A%0A",
  linkedin: "https://www.linkedin.com/in/yennyfer-pollock",
  linkedinDisplay: "linkedin.com/in/yennyfer-pollock",
  location: "United States",
} as const;

export const HERO = {
  name: "Yennyfer Pollock",
  role: "B2B Account Management · Latin America",
  qualifier: "B2B Sales · Latin America & the Caribbean · Bilingual (EN/ES)",
  valueLine: "Converting complexity into clarity.",
  bridge:
    "I'm the bridge between headquarters and international markets — I turn fragmented sales operations into systems that close business and keep customers coming back.",
  proof:
    "$26M+ in new business generated across Latin America, the Caribbean, EMEA and APAC. Forecast error cut from 18% to 6% across four countries.",
  credibilityChips: ["United States", "Open to remote, hybrid or on-site roles and regular business travel"],
} as const;

export const ABOUT = {
  paragraphs: [
    "Revenue slows down when sales, operations, and channel partners pull in different directions. I've sat at every one of those tables.",
    "I've spent my career inside global B2B companies — industrial equipment, commercial LED lighting — as the person the sales team, headquarters, and the distributor network all come to. I've been the enabler, the analyst, the systems owner, and the closer. That cross-functional depth means I don't just bridge the gaps between those functions: I see them coming.",
    "My focus has been Latin America, the Caribbean and Canada. Across my career I've managed 40+ distributor, agent and enterprise accounts in Central America, South America and the Caribbean — typically two to three partners per country. Behind those accounts, I've worked across a global network: headquarters in Germany, manufacturing plants, OEM suppliers in Europe, Asia and Brazil, and third-party logistics providers. I work with distributors, agents and enterprise accounts in Spanish and English, and I turn scattered data, unclear pricing, slow quotes and partners with no front door into systems people trust and use. Then revenue moves.",
    "I lead with questions, not pitches. I'm bilingual (EN/ES), based in the United States, and I'm looking for an in-house team that wants to grow its Latin American business.",
  ],
} as const;

export const CAPABILITIES = [
  {
    title: "Account Management & Retention",
    subtitle: "One point of contact, from first question to renewal.",
    items: [
      "End-to-end ownership of the customer relationship",
      "Escalation handling, credit disputes, RMA resolution",
      "Account growth: upsell, renewals and win-back",
      "Advocating for the customer inside the business",
      "Business reviews, product demos and tailored presentations",
      "Bilingual customer service and customer experience (EN/ES)",
    ],
  },
  {
    title: "Consultative & Inside Sales",
    subtitle: "I lead with questions, not pitches.",
    items: [
      "Consultative, discovery-led selling (Sandler-trained)",
      "Converting inbound leads into closed business",
      "New distributor and agent signings",
      "Contract and pricing negotiation",
      "Bilingual demos and training to remove buying hesitation",
    ],
  },
  {
    title: "Sales & Commercial Operations",
    subtitle: "The system of record that leadership actually trusts.",
    items: [
      "CRM administration & pipeline management (Salesforce)",
      "Sales forecasting & KPI reporting",
      "Data cleanup & process standardization",
      "Quote-to-cash & order management",
      "Pricing, rebate and incentive program design",
    ],
  },
  {
    title: "Channel & Distributor Growth",
    subtitle: "Partners sell more when someone makes it easy to sell.",
    items: [
      "Distributor & partner onboarding and development",
      "Bilingual enablement, training and sales collateral",
      "OEM program coordination & dropshipment",
      "Third-party logistics (3PL) coordination",
      "Partner incentive & rebate program design",
    ],
  },
  {
    title: "Systems, ERP & Process",
    subtitle: "Implementations that people adopt, not just install.",
    items: [
      "SAP ERP implementation & business requirements gathering",
      "PIM implementation (Contentserv)",
      "AI-driven workflows",
      "Six Sigma Green Belt process discipline",
    ],
  },
  {
    title: "Marketing & Product Marketing",
    subtitle: "Clear products, consistent messaging, ready-to-sell channels.",
    items: [
      "Product marketing for global industrial equipment",
      "Go-to-market strategy and channel messaging",
      "Sales enablement collateral and bilingual training materials",
      "Digital marketing analytics and inbound marketing (HubSpot)",
    ],
  },
] as const;

export const RESULTS = [
  { value: "$26M+", label: "in new business generated", attribution: "Latin America, Caribbean, EMEA and APAC" },
  { value: "18% → 6%", label: "forecast error, across four countries", attribution: "SAP ERP rollout in Mexico, Chile, Brazil and Peru" },
  { value: "$1.8M", label: "recovered in aged industrial inventory", attribution: "Rebate & incentive program design" },
  { value: "50%", label: "faster quote response times", attribution: "Process standardization & AI-enhanced workflows" },
  { value: "60%", label: "fewer order errors", attribution: "Process standardization" },
  { value: "500+", label: "SKUs consolidated into one product platform", attribution: "Cross-functional PIM implementation" },
  { value: "120+", label: "users onboarded onto SAP ERP", attribution: "Bilingual adoption across 4 countries" },
  { value: "40+", label: "channel partners enabled", attribution: "Bilingual training & certification collateral" },
  { value: "$175M+", label: "annual sales volume supported", attribution: "Affiliates in Canada, Mexico, Chile and Brazil, plus dealers across Latin America" },
] as const;

export const RESULTS_VISIBLE_COUNT = 5;

export const COMPANY_LINKS: Record<string, string> = {
  "Cree Lighting USA LLC": "https://www.creelighting.com/",
  "Wacker Neuson SE": "https://www.wackerneuson.com/us/",
};

export const CASE_STUDIES = [
  {
    title: "No front door for the channel",
    company: "Cree Lighting USA LLC",
    period: "2021–2025",
    problem:
      "Growth across Latin America and the Caribbean was capped by channel friction. Distributors and agents had no single point of contact, there was no inside sales process to convert inbound leads, and CRM discipline was missing — slowing onboarding, quoting and deal velocity across the region.",
    whatIDid:
      "I became the single point of contact for distributors and external sales agents. I built a structured process to convert inbound leads into closed sales, paired it with outbound effort and a segmented growth strategy (existing-account expansion, new-customer acquisition, inactive-account win-back), and designed a Salesforce pipeline dashboard backed by a three-month data cleanup.",
    result:
      "$12M+ in new business through distributor signings, agent contracts, enterprise renewals and referrals — including institutional accounts in sports infrastructure and public utilities across Mexico and Central America. Quote response times dropped 50%. Order errors dropped 60%.",
  },
  {
    title: "The objection wasn't price",
    company: "Cree Lighting USA LLC",
    period: "2021–2025",
    problem:
      "Distributors across Latin America were slow to commit to orders. On the surface the hesitation looked like a pricing issue. Underneath it were technical specs, installation complexity and long lead times, and partners didn't feel confident they could deliver after the sale.",
    whatIDid:
      "I didn't push product. I used Sandler questioning to find the real concern behind each hesitation. For one distributor weighing a large order, it turned out to be fear of the installation itself, not the price. I gave bilingual demos and training to make installation simpler. I tracked every touchpoint in Salesforce to spot buying signals early. And I worked with product management and logistics to remove friction on lead times and delivery.",
    result:
      "Once the installation fear was gone, that distributor's order closed within the week. Across the region, deals moved faster and partner trust grew. This consultative approach was part of the $12M+ in new business I contributed at Cree.",
  },
  {
    title: "An ERP rollout that had to work in four countries",
    company: "Wacker Neuson SE",
    period: "2015–2018",
    problem:
      "A new SAP ERP rollout across Mexico, Chile, Brazil and Peru risked low adoption and unpredictable forecasting, with no dedicated regional lead to translate between headquarters and each local market.",
    whatIDid:
      "I served as the regional subject matter specialist, traveling with IT and business analysts to gather business requirements market by market, and drove bilingual adoption with the teams who would use the system every day.",
    result:
      "120+ users onboarded across the four countries, and forecast error dropped from 18% to 6% — giving global sales leadership numbers they could plan against.",
  },
  {
    title: "500+ SKUs and no single source of truth",
    company: "Wacker Neuson SE",
    period: "2018–2020",
    problem:
      "More than 500 SKUs sat scattered across disconnected systems. Product messaging contradicted itself between channels, slowing lead-to-quote conversion and making go-to-market execution unreliable.",
    whatIDid:
      "I led the cross-functional PIM implementation that consolidated 500+ SKUs into a centralized digital platform, working across engineering, marketing and sales — then built the channel enablement materials distributors and reps needed to actually use it.",
    result:
      "Lead-to-quote conversion improved 20%, and the customer journey from discovery to close became measurably shorter and more consistent.",
  },
] as const;

export const TESTIMONIALS: readonly { quote: string; name: string; role: string }[] = [
  {
    quote:
      "She has focused on business and dealer development and has contributed to the rapid growth of our business in the region with sales reaching USD 175,000,000 in 2015. … Yennyfer is intelligent and supports this intellectual capability with very strong emotional intelligence skills in relating to and with people at all levels of the organization.",
    name: "Christopher Barnard",
    role: "Former President & CEO, Wacker Neuson Corporation",
  },
  {
    quote:
      "Yennyfer also worked hand in hand with the 5 Affiliate and Area Managers (and their teams) to provide the corporate support required by them to create and execute the achievement of the annual WNC (Wacker Neuson Corporation) sales budget. … Her affinity for Latin American culture has also been a valuable asset as we grow our business in this rapidly expanding market.",
    name: "Robert S. Phaneuf",
    role: "Former VP International Sales, Wacker Neuson Corporation",
  },
];

export const EXPERIENCE = [
  {
    role: "Bilingual Sales Operations & Support Lead | Account Management",
    company: "Cree Lighting USA LLC · Milwaukee, WI",
    detail: "Commercial LED lighting · ~430 employees · $325M revenue",
  },
  {
    role: "Product Marketing Manager",
    company: "Wacker Neuson SE · Milwaukee, WI",
    detail: "Global industrial equipment · ~5,800 employees · ~$1.7B revenue",
  },
  {
    role: "International Sales Analyst II, Market Development",
    company: "Wacker Neuson SE · Milwaukee, WI",
    detail: "",
  },
  {
    role: "International Sales Analyst",
    company: "Wacker Neuson SE · Milwaukee, WI",
    detail: "",
  },
] as const;

export const LANGUAGES = "English · Spanish · Portuguese (elementary)";

export const EDUCATION =
  "MBA, Concordia University Wisconsin (in progress) · BA, Management Sciences & Marketing, UNITEC — Valencia, Venezuela";

export const TOOLS = [
  "Salesforce CRM",
  "SAP ERP",
  "SAP Hybris",
  "HubSpot",
  "Power BI",
  "Contentserv PIM",
  "Oracle",
  "Advanced Excel",
  "PowerPoint",
  "Google Workspace",
] as const;

export const AI_WORK = {
  paragraphs: [
    "I use AI the way I use any other system: to remove friction and give people back their time. In my last role, AI-enhanced workflows were part of how quote response times came down 50%. I've since completed AI training through Google Cloud, MIT OpenCourseWare, AWS, the University of Helsinki and Anthropic Academy.",
    "This site is one of the results — I designed and built it myself with Astro, TypeScript and Claude Code.",
  ],
} as const;

export const CERTIFICATIONS = [
  "Sandler Sales Training",
  "Six Sigma Green Belt",
  "HubSpot Sales Enablement",
  "AI Fluency (Anthropic Academy)",
  "AI for Sales (Salesforce)",
  "Machine Learning Essentials (AWS)",
  "PMI Member",
] as const;

export const CONTACT_SECTION = {
  heading: "Let's talk",
  paragraphs: [
    "I'm looking for an in-house role where I can grow B2B accounts in Latin America, the Caribbean and other international markets — Account Management, Inside Sales, Channel or Sales Operations, with a company that sells something real.",
    "If your revenue is leaking somewhere between headquarters and your Latin American customers, that's the problem I know how to fix.",
  ],
  resumeNote: "Resume available on request.",
} as const;
