export const SERVICES_TABS = [
  {
    id: "income-tax",
    label: "Income Tax",
    hero: {
      title: "Income Tax Filing & Advisory",
      subtitle: "Complete income tax planning, filing, and advisory support for individuals, freelancers, and businesses.",
      desc: "Stay compliant with income tax regulations, minimize your liabilities legally, and handle tax notices stress-free. JSKA helps you calculate, file, and plan your taxes with expert CAs.",
      primaryCta: "File Your ITR Now",
      secondaryCta: "Talk to a Tax Expert",
    },
    services: [
      { title: "ITR Filing for Salaried", desc: "Fast and accurate filing of ITR-1/ITR-2 for salaried employees, including claims for deductions and exemptions." },
      { title: "Capital Gains Filing", desc: "Expert tracking, calculation, and filing of taxes on stocks, mutual funds, crypto, intraday trading, and property sales." },
      { title: "Business & Professional ITR", desc: "Tax filing for freelancers, consultants, and business owners under presumptive taxation schemes (ITR-3/ITR-4)." },
      { title: "Updated Return (ITR-U)", desc: "Need to correct errors or file a missed return from previous years? Support for filing ITR-U compliance." },
      { title: "Advance Tax Estimation", desc: "Quarterly calculations and advice to estimate and pay your advance tax obligations, avoiding interest penalties under 234B/234C." },
      { title: "Tax Notice Management", desc: "Help drafting responses and representing your case for tax notices under Sections 139(9), 143(1), 143(3), or 148." },
      { title: "NRI Tax Advisory", desc: "Complete taxation and compliance support for Non-Resident Indians (NRIs) with income or assets in India." },
      { title: "HUF Registration & Filing", desc: "Setup and register Hindu Undivided Family (HUF) entities to legally optimize and divide family tax liability." },
      { title: "Year-Round Tax Planning", desc: "Dedicated advisory sessions to structure investments, payroll, and asset holdings to legally minimize tax liabilities." }
    ],
    extras: [
      {
        type: "highlight",
        title: "Received an Income Tax Notice?",
        subtitle: "Don't panic. Our experts have you covered.",
        list: [
          "Defective Return Notices under Section 139(9)",
          "Intimation under Section 143(1) with tax demands",
          "Scrutiny assessment notices under Section 143(2)",
          "Income escaping assessment under Section 148",
          "End-to-end response drafting and online submission support"
        ],
        cta: "Resolve Your Tax Notice"
      },
      {
        type: "list",
        title: "Who We Help",
        items: ["Salaried Employees", "Freelancers & Creators", "Stock & F&O Traders", "Crypto Investors", "NRIs", "Small Businesses & HUFs"]
      },
      {
        type: "features",
        title: "Why Choose JSKA for Income Tax?",
        items: [
          { title: "CA-Assisted Filing", desc: "Your returns are prepared and filed by qualified experts, not automated bots." },
          { title: "24-Hour Delivery", desc: "Once you upload your documents, we compute and file your return within 24 hours." },
          { title: "Live Video Walkthrough", desc: "Interactive video call explaining your tax computation and saving areas." },
          { title: "Continuous Support", desc: "We support you post-filing with query resolution and notice protection." }
        ]
      }
    ],
    finalCta: {
      title: "Ready to File Your Income Tax Return?",
      desc: "Join thousands of taxpayers who trust JSKA for quick, accurate, and optimized ITR filing.",
      btn: "Get Started with ITR Filing →"
    }
  },
  {
    id: "gst",
    label: "GST Compliance",
    hero: {
      title: "GST Compliance & Advisory",
      subtitle: "Complete GST compliance support for businesses — from registration and return filing to reconciliation, notice handling and representation.",
      desc: "GST requirements can become complicated as your business grows. JSKA helps businesses manage their regular GST obligations, maintain compliance and respond appropriately when issues arise.",
      primaryCta: "Get GST Assistance",
      secondaryCta: "Talk to a GST Expert",
    },
    services: [
      { title: "GST Registration", desc: "Get assistance with GST registration and ensure your business is set up correctly for compliance." },
      { title: "GST Return Filing", desc: "Regular preparation and filing of applicable GST returns with a focus on accuracy and timely compliance." },
      { title: "GST Compliance", desc: "Ongoing support to help businesses manage their GST obligations and statutory requirements." },
      { title: "GST Reconciliation", desc: "Review and reconciliation of relevant transaction and tax data to identify discrepancies and support accurate reporting." },
      { title: "Input Tax Credit Support", desc: "Assistance in reviewing eligible input tax credit information and identifying potential discrepancies." },
      { title: "GST Notice Handling", desc: "Received a GST notice? JSKA can assist with understanding the notice, preparing the required response and providing representation support where applicable." },
      { title: "GST Advisory", desc: "Practical guidance on GST-related requirements, transactions and compliance matters." },
      { title: "GST Amendments", desc: "Assistance with applicable changes and updates to GST registration and related information." },
      { title: "GST Cancellation", desc: "Support with the applicable GST cancellation process and related compliance requirements." },
    ],
    extras: [
      {
        type: "highlight",
        title: "Received a GST Notice?",
        subtitle: "Don't ignore it.",
        list: [
          "Understand the notice",
          "Review the underlying issue",
          "Identify the required information",
          "Prepare the appropriate response",
          "Assist with representation where applicable",
          "Follow up on the compliance process"
        ],
        cta: "Discuss Your GST Notice"
      },
      {
        type: "list",
        title: "Who We Help",
        items: ["Individuals with applicable GST requirements", "Proprietorships", "Partnerships", "LLPs", "Startups", "Small and medium businesses", "Companies", "Growing enterprises"]
      },
      {
        type: "features",
        title: "Why Choose JSKA for GST?",
        items: [
          { title: "Timely Compliance", desc: "Stay organized with your recurring GST requirements." },
          { title: "Practical Guidance", desc: "Understand what needs to be done without unnecessary complexity." },
          { title: "End-to-End Support", desc: "From registration and returns to notices and representation." },
          { title: "Business-Focused Service", desc: "Our support is designed around your actual business requirements." }
        ]
      }
    ],
    finalCta: {
      title: "Need Help Managing Your GST?",
      desc: "Let JSKA handle your GST compliance while you focus on running your business.",
      btn: "Get GST Assistance →"
    }
  },
  {
    id: "roc",
    label: "ROC & MCA",
    hero: {
      title: "ROC & MCA Compliance Services",
      subtitle: "End-to-end corporate compliance support to help businesses manage their ROC and MCA requirements.",
      desc: "Corporate compliance involves multiple statutory filings, records and regulatory requirements. JSKA provides structured support to businesses for their applicable ROC and MCA compliance needs.",
      primaryCta: "Get Compliance Support",
      secondaryCta: "Talk to an Expert",
    },
    services: [
      { title: "Company Compliance", desc: "Support for ongoing statutory and regulatory compliance requirements applicable to companies." },
      { title: "ROC Annual Compliance", desc: "Assistance with applicable annual filings and related compliance requirements." },
      { title: "MCA Filings", desc: "Support for applicable filings and submissions through the MCA framework." },
      { title: "LLP Compliance", desc: "Compliance assistance for applicable LLP statutory requirements." },
      { title: "Director Compliance", desc: "Support for applicable director-related regulatory and filing requirements." },
      { title: "Event-Based Compliance", desc: "Assistance when specific corporate events require statutory filings or updates." },
      { title: "Company Changes", desc: "Support for applicable changes to company information and statutory records." },
      { title: "Corporate Documentation", desc: "Assistance with maintaining relevant corporate compliance documentation." },
      { title: "Compliance Review", desc: "Review of applicable compliance requirements to identify pending or upcoming obligations." }
    ],
    extras: [
      {
        type: "highlight",
        title: "Stay Compliant. Stay Focused on Business.",
        desc: "JSKA can support businesses through their recurring corporate compliance requirements and help them understand what needs to be completed and when.",
        subtitle: "Our approach:",
        list: ["Understand → Review → Prepare → File → Follow Up"]
      },
      {
        type: "list",
        title: "Who We Help",
        items: ["Private Limited Companies", "Public Companies", "LLPs", "Startups", "Small Businesses", "Growing Companies", "Established Corporates"]
      },
      {
        type: "features",
        title: "Why Choose JSKA?",
        items: [
          { title: "Structured Compliance Support", desc: "Keep your corporate compliance activities organized." },
          { title: "End-to-End Assistance", desc: "Support across applicable ROC and MCA requirements." },
          { title: "Timely Follow-Up", desc: "Reduce the risk of missing important compliance activities." },
          { title: "Business-Friendly Approach", desc: "Professional compliance support without unnecessary complexity." }
        ]
      }
    ],
    finalCta: {
      title: "Not Sure What Your Company Needs to File?",
      desc: "Talk to JSKA and understand your applicable ROC & MCA compliance requirements.",
      btn: "Check Your Compliance →"
    }
  },
  {
    id: "accounting",
    label: "Accounting",
    hero: {
      title: "Bookkeeping & Accounting Services",
      subtitle: "Reliable bookkeeping and accounting support for Indian and international businesses.",
      desc: "Accurate books are essential for better financial visibility and informed business decisions. JSKA provides bookkeeping and accounting support that helps businesses maintain organized financial records and streamline their day-to-day accounting operations.",
      primaryCta: "Outsource Your Bookkeeping",
      secondaryCta: "Talk to Our Team",
    },
    services: [
      { title: "Bookkeeping", desc: "Maintain organized and up-to-date financial records for your business." },
      { title: "Accounts Payable", desc: "Support for recording, tracking and managing payable transactions." },
      { title: "Accounts Receivable", desc: "Support for maintaining customer receivables and related accounting records." },
      { title: "Bank Reconciliation", desc: "Reconcile business bank transactions with accounting records to identify discrepancies." },
      { title: "Transaction Recording", desc: "Accurate recording and classification of relevant business transactions." },
      { title: "Monthly Accounting", desc: "Ongoing accounting support to keep financial records updated throughout the year." },
      { title: "Month-End Support", desc: "Assistance with month-end accounting activities and financial record preparation." },
      { title: "Financial Reporting Support", desc: "Support with relevant financial reports and accounting information for business use." }
    ],
    extras: [
      {
        type: "highlight",
        title: "Focus on Your Business. Let Us Support Your Books.",
        desc: "Outsourcing accounting activities can help businesses reduce administrative workload and maintain consistent financial records.",
        subtitle: "JSKA can provide support for:",
        list: [
          "Regular bookkeeping", "Transaction recording", "Bank reconciliation", 
          "Accounts payable", "Accounts receivable", "Monthly accounting", 
          "Month-end activities", "Reporting support"
        ]
      },
      {
        type: "list",
        title: "Indian Business Support",
        desc: "We provide accounting and bookkeeping support for applicable Indian business requirements.",
        items: ["Startups", "Small businesses", "SMEs", "Growing companies", "Professional firms", "Corporates"]
      },
      {
        type: "list",
        title: "International / US Client Support",
        desc: "JSKA also provides bookkeeping and accounting support for international clients, including applicable support for US-based businesses.",
        items: ["Bookkeeping support", "Transaction recording", "Reconciliation", "Accounts payable support", "Accounts receivable support", "Payroll-related accounting support", "Month-end accounting support", "Reporting support"]
      },
      {
        type: "features",
        title: "Why Outsource Your Bookkeeping?",
        items: [
          { title: "Save Internal Time", desc: "Reduce the administrative burden on your team." },
          { title: "Maintain Organized Records", desc: "Keep your financial information structured and accessible." },
          { title: "Flexible Support", desc: "Choose support based on your business requirements." },
          { title: "Business Focus", desc: "Spend more time growing your business and less time managing routine accounting work." }
        ]
      }
    ],
    finalCta: {
      title: "Looking to Outsource Your Accounting?",
      desc: "Tell us about your business and accounting requirements.",
      btn: "Talk to Our Accounting Team →"
    }
  },
  {
    id: "hr",
    label: "HR & Payroll",
    hero: {
      title: "HR, Recruitment & Payroll Services",
      subtitle: "Helping businesses manage people, recruitment and payroll processes efficiently.",
      desc: "From finding the right resources to supporting day-to-day HR activities and payroll processing, JSKA provides business-focused HR support based on your organization's requirements.",
      primaryCta: "Discuss Your HR Requirement",
      secondaryCta: "Hire Through JSKA",
    },
    services: [
      { title: "HR Outsourcing", desc: "Support businesses with selected HR activities and administrative processes." },
      { title: "Recruitment Services", desc: "Assistance with identifying and sourcing suitable candidates based on business requirements." },
      { title: "Resource Placement", desc: "Support for organizations looking for suitable resources for specific roles and requirements." },
      { title: "Candidate Screening", desc: "Initial candidate screening based on the requirements shared by the organization." },
      { title: "Interview Coordination", desc: "Support with coordinating the recruitment process between candidates and organizations." },
      { title: "Employee Documentation", desc: "Support for applicable employee-related documentation and HR administration." },
      { title: "Payroll Processing", desc: "Support for processing payroll information and coordinating payroll activities based on the organization's requirements." },
      { title: "HR Administration", desc: "Assistance with selected routine HR processes and administrative activities." }
    ],
    extras: [
      {
        type: "highlight",
        title: "Finding the Right People for Your Business",
        list: [
          "01 — Understand Your Requirement: We understand the role, skills, experience and business requirement.",
          "02 — Candidate Sourcing: We identify suitable candidates based on the requirement.",
          "03 — Screening: Candidates are reviewed against the relevant requirements.",
          "04 — Interview Coordination: We coordinate the next stages between the organization and candidates.",
          "05 — Resource Placement: Support through the placement process based on the agreed requirement."
        ]
      },
      {
        type: "highlight",
        title: "Simplify Your Payroll Operations",
        desc: "Payroll requires accuracy, consistency and timely processing.",
        subtitle: "JSKA can support businesses with applicable payroll activities, including:",
        list: [
          "Payroll data coordination", "Salary processing support", "Employee information management",
          "Payroll documentation", "Payroll-related administrative support", "Monthly payroll processing support"
        ]
      },
      {
        type: "list",
        title: "Who We Help",
        items: ["Startups", "Small and medium businesses", "Growing companies", "Corporates", "Organizations with recurring hiring requirements", "Businesses looking to outsource selected HR functions"]
      }
    ],
    finalCta: {
      title: "Looking for Talent or HR Support?",
      desc: "Tell us what your organization needs and our team will help you identify the right service.",
      btn: "Discuss Your Requirement →"
    }
  },
  {
    id: "insurance",
    label: "Insurance",
    hero: {
      title: "Insurance Solutions",
      subtitle: "Insurance assistance for individuals, families, vehicles and businesses.",
      desc: "Choosing appropriate insurance can be an important part of protecting yourself, your family and your business. JSKA helps customers explore insurance solutions based on their requirements through applicable insurance partners.",
      primaryCta: "Get Insurance Assistance",
      secondaryCta: "Discuss Your Requirement",
    },
    services: [
      { title: "Life Insurance", desc: "Explore life insurance solutions designed to provide financial protection and support long-term financial planning." },
      { title: "Health Insurance", desc: "Health insurance solutions for individuals and families based on applicable coverage requirements." },
      { title: "Vehicle Insurance", desc: "Insurance assistance for cars, two-wheelers and other applicable vehicles." },
      { title: "General Insurance", desc: "Support for applicable general insurance requirements for individuals and businesses." }
    ],
    extras: [
      {
        type: "highlight",
        title: "Protect What Matters Most",
        desc: "Life insurance can provide financial protection for your family and help support long-term financial planning. Our team can help you understand applicable options based on your requirement.",
        cta: "Explore Life Insurance"
      },
      {
        type: "highlight",
        title: "Be Prepared for the Unexpected",
        desc: "Health insurance can help provide financial protection against eligible medical and hospitalization expenses. We can help you explore suitable options based on your needs.",
        cta: "Explore Health Insurance"
      },
      {
        type: "highlight",
        title: "Protect Your Vehicle",
        desc: "Get assistance with applicable vehicle insurance options for your car, two-wheeler or other eligible vehicles.",
        cta: "Get Vehicle Insurance Assistance"
      },
      {
        type: "highlight",
        title: "Our Approach",
        desc: "Understand Your Requirement → Identify Applicable Options → Explain the Available Choices → Assist With the Process. \n\nThe exact products, terms, eligibility and coverage are subject to the respective insurer and applicable regulations."
      }
    ],
    finalCta: {
      title: "Looking for the Right Insurance Option?",
      desc: "Tell us what you need to protect and our team can help you explore applicable options.",
      btn: "Get Insurance Assistance →"
    }
  },
  {
    id: "loans",
    label: "Loans & Finance",
    hero: {
      title: "Loans & Financial Services",
      subtitle: "Connecting individuals and businesses with applicable financing options through banking and NBFC partners.",
      desc: "Whether you are looking for personal finance or business funding, JSKA can help you understand available financing options based on your requirements and eligibility.",
      primaryCta: "Check Your Options",
      secondaryCta: "Discuss Your Requirement",
    },
    services: [
      { title: "Personal Loans", desc: "Assistance in exploring applicable personal financing options based on eligibility and requirements." },
      { title: "Business Loans", desc: "Financing assistance for businesses looking for funds for eligible business requirements." },
      { title: "Business Expansion Finance", desc: "Explore applicable financing options for business expansion and growth requirements." },
      { title: "Working Capital Finance", desc: "Assistance in exploring applicable working capital funding options for eligible businesses." },
      { title: "MSME Finance", desc: "Support for eligible MSMEs looking for appropriate financing solutions." },
      { title: "Other Financial Requirements", desc: "If your requirement does not fall into the above categories, speak with our team to understand whether an applicable financing option may be available." }
    ],
    extras: [
      {
        type: "highlight",
        title: "Need Funds to Grow Your Business?",
        subtitle: "Businesses may require finance for:",
        list: [
          "Working capital", "Business expansion", "Equipment or asset requirements",
          "Business operations", "Growth initiatives", "Other eligible business purposes"
        ],
        desc: "JSKA can help you understand applicable options available through its banking and NBFC relationships."
      },
      {
        type: "highlight",
        title: "How It Works",
        subtitle: "Simple. Transparent. Requirement-Focused.",
        list: [
          "01 — Share Your Requirement",
          "02 — Understand Your Profile",
          "03 — Explore Available Options",
          "04 — Documentation",
          "05 — Application Support"
        ]
      },
      {
        type: "highlight",
        title: "Important Note",
        desc: "Loan approval, interest rates, tenure, amount, eligibility and other terms are determined by the respective bank/NBFC or financial institution based on its policies and applicable regulations. JSKA does not guarantee loan approval."
      }
    ],
    finalCta: {
      title: "Looking for a Loan or Business Finance?",
      desc: "Share your requirement with us and explore applicable financing options.",
      btn: "Check Your Financing Options →"
    }
  }
];

export const HOMEPAGE_NEW_SERVICES = [
  { id: "income-tax", title: "Income Tax", desc: "Tax advisory, ITR filing and complete income tax compliance.", link: "Explore Income Tax →" },
  { id: "gst", title: "GST Compliance", desc: "GST registration, returns, compliance, reconciliation and notice support.", link: "Explore GST →" },
  { id: "roc", title: "ROC & MCA", desc: "Corporate compliance and applicable ROC & MCA filing support.", link: "Explore ROC & MCA →" },
  { id: "accounting", title: "Bookkeeping & Accounting", desc: "Reliable bookkeeping and accounting support for Indian and international businesses.", link: "Explore Accounting →" },
  { id: "hr", title: "HR, Recruitment & Payroll", desc: "HR outsourcing, recruitment, resource placement and payroll processing support.", link: "Explore HR Services →" },
  { id: "insurance", title: "Insurance", desc: "Life, health, vehicle and applicable general insurance solutions.", link: "Explore Insurance →" },
  { id: "loans", title: "Loans & Financial Services", desc: "Personal and business financing assistance through applicable banking and NBFC partners.", link: "Explore Financial Services →" }
];

export const HOMEPAGE_CUSTOMER_NEEDS = [
  { id: "income-tax", title: "I need help with my Income Tax", desc: "ITR filing, tax advisory, tax planning and compliance support.", btn: "Get Income Tax Help →" },
  { id: "gst", title: "I need GST support", desc: "Registration, returns, compliance, reconciliation and notice handling.", btn: "Get GST Help →" },
  { id: "roc", title: "My company needs compliance support", desc: "ROC, MCA and applicable corporate compliance requirements.", btn: "Get Corporate Compliance Help →" },
  { id: "accounting", title: "I need accounting support", desc: "Bookkeeping, accounting operations, reconciliation and reporting support.", btn: "Outsource Your Accounting →" },
  { id: "hr", title: "I need employees", desc: "Recruitment, resource placement and HR support.", btn: "Find the Right Resources →" },
  { id: "hr", title: "I need payroll support", desc: "Payroll processing and related HR administration support.", btn: "Get Payroll Support →" },
  { id: "insurance", title: "I need insurance", desc: "Explore applicable life, health, vehicle and general insurance options.", btn: "Explore Insurance →" },
  { id: "loans", title: "I need a loan", desc: "Explore applicable personal or business financing options.", btn: "Discuss Your Finance Requirement →" }
];

export const HOMEPAGE_WHO_WE_SERVE = [
  { title: "Individuals", desc: "Income Tax, insurance and personal financial requirements." },
  { title: "Professionals", desc: "Tax compliance, advisory and related financial services." },
  { title: "Startups", desc: "Tax, GST, corporate compliance, accounting and HR support." },
  { title: "Small & Medium Businesses", desc: "Tax, GST, accounting, payroll, HR and financial services." },
  { title: "Corporates", desc: "Corporate compliance, accounting, payroll, recruitment and business support." },
  { title: "International Clients", desc: "Bookkeeping, accounting and payroll-related support for applicable overseas clients." }
];

export const HOMEPAGE_WHY_JSKA = [
  { title: "End-to-End Support", desc: "From regular compliance to specialized business requirements, access multiple services through one professional partner." },
  { title: "Professional Expertise", desc: "Get support across tax, compliance, accounting, HR and financial service requirements." },
  { title: "Business-Focused Approach", desc: "Our services are designed around your actual business and individual requirements." },
  { title: "Indian & International Support", desc: "Accounting and bookkeeping support for both Indian and applicable international clients." },
  { title: "Simplified Process", desc: "We make complex financial, compliance and business processes easier to understand and manage." },
  { title: "Long-Term Support", desc: "Our objective is not just to complete one task, but to support your ongoing requirements." }
];

export const HOMEPAGE_HOW_IT_WORKS = [
  { title: "01 — Tell Us What You Need", desc: "Choose the service that matches your requirement." },
  { title: "02 — Discuss Your Requirement", desc: "Our team understands your situation and requirements." },
  { title: "03 — Get the Right Support", desc: "We recommend the appropriate service and next steps." },
  { title: "04 — Complete the Process", desc: "Our team works with you through the applicable process." },
  { title: "05 — Continue With Confidence", desc: "Get ongoing support for recurring business requirements where applicable." }
];
