// ─────────────────────────────────────────────────────────────
// All website content lives here. Edit text, projects and
// contact details in this one file.
// ─────────────────────────────────────────────────────────────

export const company = {
  name: 'JSK Associates Consulting',
  legalName: 'JSK Associates Consulting Private Limited',
  cin: 'U70200TS2026PTC211634',
  founded: 2026,
  email: 'harikishore@jskacpl.com',
  hrEmail: 'hr@jskacpl.com',
  phone: '+91 90301 58713', // TODO: confirm this is the client-enquiry number
  phoneHref: 'tel:+919030158713',
  whatsappHref: 'https://wa.me/919030158713',
  address: [
    'D.No. C3-300, Ground Floor, Vayuputra Nilayam',
    'HUDA, Tirumalagiri, Chandanagar',
    'Hyderabad 500050, Telangana, India',
  ],
}

export const nav = [
  { label: 'What we do', href: '/#what-we-do' },
  { label: 'Work', href: '/#work' },
  { label: 'Skill pooling', href: '/#skill-pooling' },
  { label: 'Finance & manpower', href: '/#business-services' },
  { label: 'About us', href: '/about' },
]

export const capabilities = [
  {
    name: 'Full-stack engineering',
    text: 'Web platforms, SaaS products and mobile apps, from database to interface, built to run in production.',
    stack: 'React · Next.js · React Native · Node.js · Python · FastAPI · PostgreSQL',
  },
  {
    name: 'AI engineering',
    text: 'AI agents, chatbots, voice bots and document intelligence that plug into your data and act on it, with people in the loop where it matters.',
    stack: 'LLMs · RAG · Tool calling · LangChain · WhatsApp & voice',
  },
  {
    name: 'UI / UX design',
    text: 'Research, flows, wireframes and polished interfaces that make complex products feel simple to use.',
    stack: 'Figma · Design systems · Prototyping · Usability testing',
  },
  {
    name: 'IoT & embedded systems',
    text: 'Firmware, sensors and connected devices, with the cloud dashboards and alerts that turn their data into decisions.',
    stack: 'ESP32 · Arduino · Raspberry Pi · MQTT · Embedded C',
  },
  {
    name: 'SAP & enterprise',
    text: 'SAP consulting, custom development and integration of SAP with web apps, CRMs and third-party systems.',
    stack: 'SAP S/4HANA · ABAP · Fiori · SAP BTP · REST / OData',
  },
  {
    name: 'Cloud, DevOps & automation',
    text: 'Deployment, monitoring and workflow automation (reminders, reports and data sync) that remove manual work.',
    stack: 'Google Cloud · AWS · Docker · CI/CD · SMS & voice APIs',
  },
  {
    name: 'IT, SAP & Microsoft skill pooling',
    text: 'Need extra hands? We provide every role you need, from full-stack, mobile and AI engineers to SAP and Microsoft consultants, QA and DevOps. Pre-vetted, on contract or as a dedicated team, ready to start quickly and scaled up or down as you need.',
    stack: 'Full-stack (React · Node.js · Java · Python · .NET) · Mobile · AI / ML · Data · SAP ABAP · FICO · MM · SD · Basis · Microsoft Azure · Power BI · Power Platform · Dynamics 365 · SharePoint · QA · DevOps · UI / UX',
  },
]

export const work = {
  courtlife: {
    name: 'Court Life',
    sector: 'Legal technology',
    title: 'Case management that never lets an advocate miss a hearing',
    text: 'Law firms were tracking cases in diaries and spreadsheets. Court Life gives every firm one place to manage cases by CNR number, assign work to its team, and remind clients automatically before each hearing.',
    points: [
      'Password-free sign-in with mobile OTP',
      'Firms self-register and manage their own teams',
      'Automated SMS and voice-call hearing reminders',
      'Live in production on Google Cloud',
    ],
    stack: ['React', 'Python FastAPI', 'Google Cloud', 'SMS & voice APIs'],
  },
  gohomeyy: {
    name: 'GoHomeyy',
    sector: 'Food & consumer marketplace',
    // TODO: confirm GoHomeyy description
    title: 'Two apps connecting home chefs with the people who love their food',
    text: 'GoHomeyy is a marketplace for home-cooked meals. We designed and built both sides: a customer app to discover nearby home chefs and order, and a chef app to run the kitchen, accept orders and track earnings.',
    points: [
      'Customer app: discover, order and track in real time',
      'Chef app: menus, order queue and daily earnings',
      'OTP login, notifications and secure payments',
      'Shared cloud backend for both apps',
    ],
    stack: ['React Native', 'Node.js', 'Cloud backend', 'Payments'],
  },
  assist: {
    name: 'JSK Assist',
    sector: 'AI agent · In-house product',
    title: 'An AI support agent that answers, looks things up and takes action',
    text: 'Our in-house AI agent for businesses. It answers customers on WhatsApp and the website, checks orders and appointments in your systems, books and updates records, and hands over to a person when a conversation needs one.',
    points: [
      'Works on WhatsApp, the website and voice',
      'Connects to CRMs, ERPs and spreadsheets',
      'Takes actions, not just answers',
      'Hands over to your team with full context',
    ],
    stack: ['LLMs', 'Python', 'RAG', 'WhatsApp API'],
  },
  flow: {
    name: 'JSK Flow',
    sector: 'AI agent automation',
    title: 'AI agents that run your repetitive business workflows end to end',
    text: 'An automation platform where AI agents handle multi-step work on their own: qualifying new leads, reading invoices, following up on payments and updating every system along the way. Teams set up a workflow once and the agents run it every day.',
    points: [
      'Visual workflows with AI decision steps',
      'Triggers from forms, email, WhatsApp and schedules',
      'Connects to CRMs, sheets, accounting and calendars',
      'Full run history with human approval where needed',
    ],
    stack: ['Python', 'LLMs', 'Workflow engine', 'REST & webhooks'],
  },
  hr: {
    name: 'HR Portal',
    sector: 'HR & people operations',
    title: 'One portal for attendance, leave, payroll and hiring, with an AI HR assistant',
    text: 'A complete HR portal for growing companies. Employees mark attendance, apply for leave and download payslips. HR approves requests, runs payroll and tracks hiring. Its built-in AI assistant answers policy and leave questions instantly.',
    points: [
      'Attendance, leave and holiday calendars',
      'Payroll runs and downloadable payslips',
      'Recruitment pipeline and employee onboarding',
      'AI assistant for HR policy and leave questions',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'LLMs'],
  },
}

export const briefs = [
  'A customer and partner app for a marketplace',
  'A WhatsApp bot that takes orders and bookings',
  'An internal dashboard that replaces spreadsheets',
  'Sensor monitoring for a factory floor or farm',
  'SAP integration with an e-commerce store',
  'An AI assistant trained on company documents',
  'A redesign of a product customers find hard to use',
  'Automated reminders, reports and follow-ups',
  'Two full-stack developers for six months',
  'SAP ABAP and FICO consultants for an S/4HANA rollout',
  'A Power BI and Azure team for our reporting',
]

export const approach = [
  { when: 'Week 1', title: 'Understand', text: 'A free working session on your business and users. We say plainly what to build first, and what not to build at all.' },
  { when: 'Week 2', title: 'Plan & design', text: 'Clickable designs, a written scope, a timeline and a fixed price, agreed before any code is written.' },
  { when: 'Weeks 3 onwards', title: 'Build in the open', text: 'Short cycles with a working demo every week, so you see progress and can change direction early.' },
  { when: 'Launch & after', title: 'Ship & support', text: 'We deploy, monitor and keep improving. Code, cloud accounts and data are yours from day one.' },
]

export const leadership = [
  { name: 'Sai Hari Kishore Babu Kuruba', role: 'Director · Sales', phone: '+91 83096 06393' },
  { name: 'Rajesh Kumar Soda', role: 'Director', phone: '' },
  { name: 'Arun Kumar Vaddi', role: 'Head of Sales', phone: '+91 79897 59695' },
  { name: 'Chinnarayudu', role: 'Business Development & Project Manager', phone: '+91 86882 61165' },
  { name: 'Bhavith', role: 'Sales & Business Development', phone: '+91 70137 57687' },
]

// Shown in the Contact section
export const salesContact = { name: 'Arun Kumar Vaddi', role: 'Head of Sales', phone: '+91 79897 59695' }

export const partners = [
  {
    name: 'Ladera Technology',
    url: 'https://laderatechnology.com',
    logo: '/partners/ladera-logo.png', // white logo, shown on a dark panel
    focus: 'SAP · Cloud · Data & AI · Cybersecurity',
    text: 'Ladera Technology is an IT consulting firm with teams in India and the UK, specialising in SAP, cloud, data and AI, and cybersecurity. Together we deliver enterprise and SAP programmes with the depth of a large consultancy and the speed of a focused team.',
  },
]

// Robot "Book a free consultation" chat sends requests by email via Web3Forms (free).
// 1. Go to https://web3forms.com, enter hr@jskacpl.com and get the access key sent to that inbox.
// 2. Add it as VITE_WEB3FORMS_KEY in Vercel. Requests then arrive at hr@jskacpl.com automatically.
export const leadForm = {
  // Public key (safe in browser code). VITE_WEB3FORMS_KEY in Vercel or .env overrides it if set.
  accessKey: import.meta.env.VITE_WEB3FORMS_KEY || '42444e8d-784a-469c-8c5d-166b48f23222',
}

// Floating robot assistant
export const robot = {
  side: 'right', // 'right' or 'left': where the robot starts
  draggable: true, // desktop visitors can drag it to the other side
}

// Auto-sliding "vision" section under the hero.
// For each slide, put photos in public/images/ and set main / small (e.g. './images/ai-main.jpg').
// Leave a photo empty to show the built-in illustration instead.
// Wrap words in **double stars** to make them bold. mainPos / smallPos (optional) choose which part of a photo stays visible.
export const visionSlides = [
  {
    title: 'Your idea. Our engineering.',
    text: [
      'JSK Associates Consulting is a **hands-on technology partner** for businesses that want software to drive real results. With skills across full-stack development, AI, UI/UX, IoT and SAP, we turn a rough idea into a product your customers actually use.',
      'We keep things simple: a clear plan, a fixed price, a working demo every week, and a team that stays with you after launch.',
    ],
    cta: { label: 'About us', href: '/about' },
    main: './images/vision-main.jpg', mainAlt: 'Growth path with milestones reaching a goal', mainPos: '60% 50%',
    small: './images/vision-small.jpg', smallAlt: 'A software team working together',
    art: 'growth', smallArt: 'ship',
  },
  {
    title: 'AI that does real work.',
    text: [
      'Our AI agents and chatbots **answer customers, book appointments and update your systems** on their own, on WhatsApp, your website or a phone call.',
      'Automations take care of reminders, follow-ups and reports, so your team gets **hours back every week** and nothing slips through the cracks.',
    ],
    cta: { label: 'See our AI work', href: '#work' },
    main: './images/ai-main.jpg', mainAlt: 'A hand touching a glowing AI network with chat bubbles', mainPos: '70% 50%',
    small: './images/ai-small.jpg', smallAlt: 'A customer confirming a booking through an AI chat assistant',
    art: 'ai', smallArt: 'chat',
  },
  {
    title: 'Built to scale, supported for years.',
    text: [
      'From cloud platforms to **IoT devices and SAP integrations**, we build systems that stay fast, secure and reliable as your business grows.',
      'After launch we monitor, maintain and improve, and your **code, cloud and data always stay yours**.',
    ],
    cta: { label: 'What we do', href: '#what-we-do' },
    main: './images/scale-main.jpg', mainAlt: 'A cloud connected to a phone, a chip, servers and a factory',
    small: './images/scale-small.jpg', smallAlt: 'An engineer checking a system monitoring dashboard next to an IoT board',
    art: 'cloud', smallArt: 'monitor',
  },
]

export const visionAutoplayMs = 6000 // time per slide

// Non-IT business services. ("Technical manpower" is left out here because IT/SAP/Microsoft
// staffing is already covered by the Skill pooling section.)
export const businessServices = [
  {
    id: 'finance',
    icon: 'Calculator',
    name: 'Accounting & Finance Services',
    intro: 'Accurate books, on-time filings and clear reports, so you always know where your money stands.',
    items: [
      'Bookkeeping & general accounting',
      'Accounts payable & receivable',
      'GST & TDS filing',
      'Income tax & tax compliance',
      'Payroll processing',
      'Bank reconciliation',
      'Financial reporting',
      'Balance sheet preparation',
      'Budgeting & financial planning',
      'Audit & compliance support',
      'Invoice & billing management',
      'Tally, SAP FICO & Zoho Books',
    ],
    need: 'Accounting & finance services',
  },
  {
    id: 'manpower',
    icon: 'HardHat',
    name: 'Manpower Management Services',
    intro: 'Reliable people for your site, factory, warehouse or office, with attendance, compliance and supervision handled.',
    items: [
      'Manpower supply & deployment',
      'Skilled & unskilled manpower',
      'Industrial manpower services',
      'Factory & production manpower',
      'Warehouse & logistics manpower',
      'Housekeeping & facility management',
      'Office administration support',
      'Construction manpower',
      'Maintenance & operations support',
      'Contract labour management',
      'Workforce attendance management',
      'Labour compliance & documentation',
      'On-site workforce supervision',
    ],
    need: 'Manpower services',
  },
]

// "What we do" image cards. Photos are free Unsplash images (Unsplash License: free for commercial use,
// no credit required), loaded from Unsplash. To use your own photo instead, put it in public/images/services/
// and set image to e.g. '/images/services/web.jpg'. If a photo can't load, the card shows its icon placeholder.
// 10 cards = 2 full rows of 5 on desktop. Healthcare sits in the middle of the first row.
export const whatWeDo = [
  { id: 'web', category: 'Product engineering', icon: 'Code2', title: 'Web & Mobile Development', text: 'Full-stack web platforms, SaaS products and Android / iOS apps, built to run in production.', link: '#work', image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=900&h=675&q=70' },
  { id: 'ai', category: 'Artificial intelligence', icon: 'BrainCircuit', title: 'AI Agents & Automation', text: 'AI agents, chatbots and voice bots that answer, decide and act, plus automations that remove manual work.', link: '#work', image: 'https://images.unsplash.com/photo-1644088379091-d574269d422f?auto=format&fit=crop&w=900&h=675&q=70' },
  { id: 'health', category: 'Healthcare technology', icon: 'HeartPulse', title: 'Healthcare Solutions', text: 'Hospital and clinic software, patient apps, appointment and records systems, telemedicine and AI assistants for care teams.', link: '#contact', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&h=675&q=70' },
  { id: 'design', category: 'Experience design', icon: 'PenTool', title: 'UI / UX Design', text: 'Research, flows and polished interfaces that make complex products simple to use.', link: '#contact', image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&h=675&q=70' },
  { id: 'sap', category: 'Enterprise applications', icon: 'Boxes', title: 'SAP Consulting & Implementation', text: 'SAP S/4HANA, ABAP, Fiori and integrations of SAP with your web apps, CRMs and partners.', link: '#partners', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&h=675&q=70' },
  { id: 'microsoft', category: 'Microsoft solutions', icon: 'LayoutGrid', title: 'Azure, Power BI & Power Platform', text: 'Azure cloud, Power BI dashboards, Power Apps, Power Automate, Dynamics 365 and SharePoint.', link: '#contact', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&h=675&q=70' },
  { id: 'cloud', category: 'Cloud & infrastructure', icon: 'Cloud', title: 'Cloud & DevOps', text: 'Deployment, CI/CD, monitoring and cost-sensible cloud setups on Google Cloud, AWS and Azure.', link: '#contact', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&h=675&q=70' },
  { id: 'iot', category: 'Connected devices', icon: 'Cpu', title: 'IoT & Embedded Systems', text: 'Firmware, sensors and connected devices, with the dashboards and alerts that turn data into decisions.', link: '#contact', image: 'https://images.unsplash.com/photo-1562408590-e32931084e23?auto=format&fit=crop&w=900&h=675&q=70' },
  { id: 'staffing', category: 'Talent', icon: 'Users', title: 'IT, SAP & Microsoft Skill Pooling', text: 'Pre-vetted developers, SAP and Microsoft consultants, QA and DevOps on contract or as dedicated teams.', link: '#skill-pooling', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&h=675&q=70' },
  { id: 'business', category: 'Business services', icon: 'Calculator', title: 'Accounting, Finance & Manpower', text: 'Bookkeeping, GST, payroll and compliance, plus skilled and unskilled manpower for site, factory and office.', link: '#business-services', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&h=675&q=70' },
]

// Separate JSK solutions with their own pages. The CA & tax site (src/ca) is served at /ca-firm
// and is reached only from the "CA & Tax" button in the menu and the footer link.
export const solutions = [
  {
    id: 'ca',
    name: 'JSK CA & Tax Services',
    href: '/ca-firm',
    tagline: 'Expert ITR filing, tax planning and compliance, handled end to end by qualified professionals on WhatsApp.',
    items: ['Income tax & ITR filing', 'GST', 'ROC & MCA', 'Accounting', 'HR & payroll', 'Insurance', 'Loans'],
    cta: 'Open CA & Tax Services',
  },
]
