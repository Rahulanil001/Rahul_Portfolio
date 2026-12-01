const PROFILE = {
  name: "Rahul",
  fullName: "Rahul B",
  role: "User Interface Designer | User Experience Designer",
  experienceYears: "4+ years",
  company: "Comorin Consulting Services",
  nationality: "Indian",
  location: "India",
  phone: "+91 9489082432",
  phoneRaw: "+919489082432",
  email: "rahulanil2023@gmail.com",
  languages: "Tamil, English, Malayalam",
  resumePdf: "assets/Rahul-B-Resume.pdf",
  availability: "Available for full-time roles & freelance projects",
  bio: "I'm a passionate UI/UX Designer with over four years of experience at Comorin Consulting Services and 10+ projects worked across web and mobile products. I specialize in creating user-centric and visually compelling interfaces, with a strong background in tools like Figma, Adobe XD, and Photoshop. I'm skilled in user research, wireframing, and prototyping, and have successfully led projects that significantly improved user experiences and satisfaction. In addition to my design work, I also have a creative side, having spent three years as a freelance wedding photographer.",
  socials: [
    { label: "Behance", short: "Bē", url: "https://www.behance.net/", note: "Portfolio showcases" },
    { label: "LinkedIn", short: "in", url: "https://www.linkedin.com/", note: "Professional profile" },
    { label: "Dribbble", short: "Dr", url: "https://dribbble.com/", note: "UI shots & explorations" },
    { label: "GitHub", short: "GH", url: "https://github.com/", note: "Web & front-end work" }
  ]
};

const PROJECTS = [
  {
    id: "fitness",
    name: "Fitness On Call",
    shortTitle: "Fitness",
    category: "Fitness Management",
    filterGroup: "mobile",
    device: "mobile",
    color: "#C9D6EE",
    accent: "#2563EB",
    cover: "assets/images/fitness/screen-07.jpg",
    coverTheme: "dark",
    role: "Lead UI/UX Designer",
    timeline: "8 weeks",
    tools: ["Figma", "FigJam", "Prototyping"],
    platforms: ["iOS App", "Android App", "Admin Web Panel"],
    summary: "Customer app, trainer app, and admin panel for finding personal trainers and booking workout sessions.",
    challenge: "Users struggled to match with verified trainers aligned to their fitness goals, schedule availability, and preferred workout style.",
    solution: "Designed an intuitive onboarding flow (gender, goals, schedule), trainer discovery with transparent profiles, and dedicated trainer & admin management views.",
    highlights: [
      "Guided onboarding flow tailored by user goals and preferences",
      "Real-time session booking & trainer availability calendar",
      "Three interconnected experiences: Customer, Trainer, and Admin"
    ],
    screens: [
      {
        src: "assets/images/fitness/screen-07.jpg",
        theme: "dark",
        group: "Customer App",
        title: "Sign In & Gender Selection",
        caption: "Phone/email login with social sign-in and personalized trainer preference onboarding."
      },
      {
        src: "assets/images/fitness/screen-10.jpg",
        theme: "dark",
        group: "Customer App",
        title: "Trainer Discovery & Profile",
        caption: "Filter trainers by date, time, location, and specialty with detailed bio, ratings, and hourly pricing."
      },
      {
        src: "assets/images/fitness/screen-02.jpg",
        theme: "dark",
        group: "Customer App",
        title: "Booking Confirmation & Session Review",
        caption: "Instant booking confirmation state paired with post-session rating and feedback flow."
      },
      {
        src: "assets/images/fitness/screen-08.jpg",
        theme: "dark",
        group: "Trainer App",
        title: "Trainer Sign In & Daily Sessions",
        caption: "Trainer dashboard tracking total sessions, upcoming client bookings, locations, and quick-call actions."
      },
      {
        src: "assets/images/fitness/screen-06.jpg",
        theme: "dark",
        group: "Trainer App",
        title: "Appointments & Monthly Calendar",
        caption: "Weekly strip and full-month calendar view displaying completed, upcoming, and open time slots."
      },
      {
        src: "assets/images/fitness/screen-11.jpg",
        theme: "dark",
        group: "Trainer App",
        title: "Notifications & Session Alarms",
        caption: "Time-sensitive appointment reminders and newly confirmed booking alerts."
      },
      {
        src: "assets/images/fitness/screen-05.jpg",
        theme: "light",
        group: "Admin Panel",
        title: "Admin Analytics Dashboard",
        caption: "Real-time KPIs for daily bookings, leads, revenue, customers, and live upcoming sessions."
      },
      {
        src: "assets/images/fitness/screen-04.jpg",
        theme: "light",
        group: "Admin Panel",
        title: "Trainer Management Directory",
        caption: "Searchable trainer table with category tags, ratings, status indicators, and quick availability access."
      },
      {
        src: "assets/images/fitness/screen-01.jpg",
        theme: "light",
        group: "Admin Panel",
        title: "Trainer Availability Calendar",
        caption: "Color-coded weekly schedule showing completed, in-progress, upcoming, available, and leave slots."
      },
      {
        src: "assets/images/fitness/screen-09.jpg",
        theme: "light",
        group: "Admin Panel",
        title: "Manage Weekly Availability",
        caption: "Multi-slot recurring weekly schedule editor with date ranges and draft/save controls."
      },
      {
        src: "assets/images/fitness/screen-03.jpg",
        theme: "light",
        group: "Admin Panel",
        title: "Mark Leave & Booked Slots Review",
        caption: "Full-day or half-day leave management displaying conflicting booked slots alongside leave details."
      }
    ]
  },
  {
    id: "batayaq",
    name: "Batayaq E-commerce Platform",
    shortTitle: "Batayaq E-commerce",
    category: "E-commerce Marketplace",
    filterGroup: "web",
    device: "laptop",
    color: "#FFE98A",
    accent: "#D97706",
    cover: "assets/images/batayaq/screen-07.jpg",
    coverTheme: "light",
    role: "Lead UI/UX Designer",
    timeline: "10 weeks",
    tools: ["Figma", "Adobe XD", "Photoshop"],
    platforms: ["Customer Storefront", "Seller Panel", "Admin Panel"],
    summary: "Trading card collector marketplace featuring a customer storefront, multi-vendor seller panel, and centralized admin dashboard.",
    challenge: "Collectors needed fast discovery across rare trading cards, clear card condition grading, and trustworthy checkout flows.",
    solution: "Built a bold, dark-immersive marketplace storefront paired with clean inventory, order tracking, and payout workflows for sellers and admins.",
    highlights: [
      "High-contrast trading card showcase & advanced rarity filtering",
      "Multi-vendor seller portal for listing, pricing, and fulfillment",
      "Streamlined admin moderation, disputes, and analytics"
    ],
    screens: [
      {
        src: "assets/images/batayaq/screen-04.jpg",
        theme: "light",
        scroll: true,
        group: "Storefront",
        title: "Marketplace Homepage",
        caption: "Hero set spotlight, Best Sellers, Best Bargains, Recently Viewed, and collector blog guides."
      },
      {
        src: "assets/images/batayaq/screen-09.jpg",
        theme: "light",
        scroll: true,
        group: "Storefront",
        title: "Card Detail & Seller Comparison",
        caption: "Detailed card attributes, condition pricing, competing seller offers, and historical sales data."
      },
      {
        src: "assets/images/batayaq/screen-08.jpg",
        theme: "light",
        scroll: true,
        group: "Storefront",
        title: "Multi-Vendor Shopping Cart",
        caption: "Grouped seller subtotals, per-vendor delivery fees, and unified checkout summary."
      },
      {
        src: "assets/images/batayaq/screen-10.jpg",
        theme: "light",
        scroll: true,
        group: "Storefront",
        title: "Customer Account & My Orders",
        caption: "Active, cancelled, completed, and returned order tracking split cleanly by vendor."
      },
      {
        src: "assets/images/batayaq/screen-07.jpg",
        theme: "light",
        group: "Seller Panel",
        title: "Seller Analytics Dashboard",
        caption: "Product count, order metrics, earnings charts, category breakdown, and daily visitor traffic."
      },
      {
        src: "assets/images/batayaq/screen-05.jpg",
        theme: "light",
        group: "Seller Panel",
        title: "Seller Card Inventory List",
        caption: "Catalog table with card condition, stock counts, active/draft/sold-out status, and quick restock."
      },
      {
        src: "assets/images/batayaq/screen-03.jpg",
        theme: "light",
        group: "Seller Panel",
        title: "Seller Order Fulfillment",
        caption: "Expandable multi-item order rows with shipping status badges and tracking numbers."
      },
      {
        src: "assets/images/batayaq/screen-06.jpg",
        theme: "light",
        group: "Admin Panel",
        title: "Admin Marketplace Dashboard",
        caption: "Platform-wide sales, income, visitors, seller growth, top products, and category performance."
      },
      {
        src: "assets/images/batayaq/screen-02.jpg",
        theme: "light",
        group: "Admin Panel",
        title: "Admin Order Management",
        caption: "Nested parent-order view breaking down fulfillment across multiple independent sellers."
      },
      {
        src: "assets/images/batayaq/screen-01.jpg",
        theme: "light",
        group: "Admin Panel",
        title: "Admin Order & Payment Details",
        caption: "Full customer shipping, billing, payment breakdown, tracking details, and chat logs."
      }
    ]
  },
  {
    id: "soulscape",
    name: "Soulscape Therapist Management",
    shortTitle: "Soulscape",
    category: "Healthcare / Therapy",
    filterGroup: "web",
    device: "laptop",
    color: "#C9F3EA",
    accent: "#0D9488",
    cover: "assets/images/soulscape/screen-07.jpg",
    coverTheme: "dark",
    role: "Lead UI/UX Designer",
    timeline: "12 weeks",
    tools: ["Figma", "FigJam", "Usability Testing"],
    platforms: ["Admin Dashboard", "Receptionist Desk", "Therapist Portal"],
    summary: "Web-based therapy appointment and clinic management system for hospitals and wellness centers.",
    challenge: "Clinics relied on fragmented spreadsheets across receptionists, therapists, and admins, causing double-bookings and delayed patient intake.",
    solution: "Created role-specific dashboards with calm visual hierarchy, instant appointment scheduling, session notes, and patient history tracking.",
    highlights: [
      "Unified scheduling calendar for receptionists and therapists",
      "Role-based access for Admins, Receptionists, and Therapists",
      "Clean, low-cognitive-load interface suited for healthcare teams"
    ],
    screens: [
      {
        src: "assets/images/soulscape/screen-07.jpg",
        theme: "dark",
        group: "Receptionist",
        title: "Appointment Booking Showcase",
        caption: "Package selection, pricing tiers, and interactive date/time slot booking flow."
      },
      {
        src: "assets/images/soulscape/screen-01.jpg",
        theme: "light",
        group: "Admin Panel",
        title: "Admin Dashboard & Appointments",
        caption: "KPI summary for total appointments, today's sessions, webinar requests, and payment status."
      },
      {
        src: "assets/images/soulscape/screen-05.jpg",
        theme: "light",
        group: "Admin Panel",
        title: "Appointment Details Drawer",
        caption: "Slide-over patient and therapist session record with editable payment and progress status."
      },
      {
        src: "assets/images/soulscape/screen-02.jpg",
        theme: "light",
        group: "Admin Panel",
        title: "Therapists Request Queue",
        caption: "Review incoming therapist, intern, and volunteer onboarding requests with credential details."
      },
      {
        src: "assets/images/soulscape/screen-04.jpg",
        theme: "light",
        group: "Therapist Panel",
        title: "Therapist Dashboard",
        caption: "Personalized practitioner overview showing assigned sessions, programs, and payment state."
      },
      {
        src: "assets/images/soulscape/screen-03.jpg",
        theme: "light",
        group: "Therapist Panel",
        title: "Create Webinar Workflow",
        caption: "Structured webinar publishing form with presenter info, cover upload, schedule, and Meet link."
      },
      {
        src: "assets/images/soulscape/screen-06.jpg",
        theme: "light",
        group: "Receptionist",
        title: "Receptionist Front-Desk View",
        caption: "Focused front-desk dashboard for managing daily patient check-ins and bookings."
      }
    ]
  },
  {
    id: "hum",
    name: "HUM App",
    shortTitle: "HUM App",
    category: "Multilingual Faith & Audio App",
    filterGroup: "mobile",
    device: "mobile",
    color: "#DAD6F3",
    accent: "#4F46E5",
    cover: "assets/images/hum/screen-04.jpg",
    coverTheme: "dark",
    role: "UI/UX Designer",
    timeline: "8 weeks",
    tools: ["Figma", "Prototyping", "User Interviews"],
    platforms: ["iOS App", "Android App"],
    summary: "Multilingual Bible application supporting text and audio across four languages, with reading plans, sermons, and an Ask Us feature.",
    challenge: "Readers across different language communities needed seamless language switching without losing their reading progress or audio queue.",
    solution: "Crafted a serene reading and audio player experience with instant four-language switching, structured daily plans, and community Q&A.",
    highlights: [
      "Synchronized text and audio Bible across 4 languages",
      "Curated daily reading plans and sermon library",
      "Interactive 'Ask Us' support and community engagement flow"
    ],
    screens: [
      {
        src: "assets/images/hum/screen-04.jpg",
        theme: "dark",
        group: "Onboarding",
        title: "Welcome & Language Selector",
        caption: "Calm onboarding flow allowing listeners to toggle up to four heart languages to switch between."
      },
      {
        src: "assets/images/hum/screen-01.jpg",
        theme: "dark",
        group: "Listening Plans",
        title: "Bible & Listening Plans",
        caption: "Browse new additions, structured 30-day or 365-day listening plans, and quick language switch."
      },
      {
        src: "assets/images/hum/screen-02.jpg",
        theme: "dark",
        group: "Ask Us",
        title: "Ask Us & Voice Recording",
        caption: "Support hub allowing users to reach pastors and theologians via voice recording or text."
      },
      {
        src: "assets/images/hum/screen-03.jpg",
        theme: "dark",
        group: "Ask Us",
        title: "Written Inquiry & Audio Playback",
        caption: "Written question form and waveform audio playback before submitting a question."
      }
    ]
  },
  {
    id: "radolabs",
    name: "Radolabs App",
    shortTitle: "Radolabs App",
    category: "Healthcare / Diagnostics",
    filterGroup: "mobile",
    device: "mobile",
    color: "#D9D7EE",
    accent: "#6D28D9",
    cover: "assets/images/radolabs/screen-05.jpg",
    coverTheme: "dark",
    role: "UI/UX Designer",
    timeline: "7 weeks",
    tools: ["Figma", "Wireframing", "Usability Testing"],
    platforms: ["iOS App", "Android App"],
    summary: "Diagnostic lab booking app supporting home sample collection, digital report storage, and family member profile management.",
    challenge: "Patients often book diagnostic tests for elderly parents or family members and struggle to track sample collection and past lab reports.",
    solution: "Designed multi-profile family booking, clear home-collection slot selection, and an organized digital report vault.",
    highlights: [
      "Quick diagnostic test & package search with transparent pricing",
      "Home sample collection scheduling with live status updates",
      "Centralized digital reports organized per family member"
    ],
    screens: [
      {
        src: "assets/images/radolabs/screen-05.jpg",
        theme: "dark",
        group: "Home & Auth",
        title: "OTP Sign In & Home Hub",
        caption: "60-minute home test onboarding and quick-action tiles for collection, reports, and family members."
      },
      {
        src: "assets/images/radolabs/screen-03.jpg",
        theme: "dark",
        group: "Booking",
        title: "Lab Tests Catalog & Order Summary",
        caption: "Diagnostic test browsing with member switching, prescription upload, and coupon support."
      },
      {
        src: "assets/images/radolabs/screen-04.jpg",
        theme: "dark",
        group: "Booking",
        title: "Checkout & Slot Scheduling",
        caption: "Streamlined home-collection date and time slot picker tailored per selected family member."
      },
      {
        src: "assets/images/radolabs/screen-02.jpg",
        theme: "dark",
        group: "Profile & Wallet",
        title: "Profile Records & Health Wallet",
        caption: "Centralized access to test records, digital reports, family profiles, and wallet transactions."
      },
      {
        src: "assets/images/radolabs/screen-01.jpg",
        theme: "dark",
        group: "Tracking",
        title: "Live Phlebotomist Tracking",
        caption: "Real-time map ETA and direct call action for scheduled home sample collection."
      }
    ]
  },
  {
    id: "amc",
    name: "Annual Maintenance Contract",
    shortTitle: "AMC Portal",
    category: "Enterprise / Service Management",
    filterGroup: "web",
    device: "laptop",
    color: "#E5F1F6",
    accent: "#0284C7",
    cover: "assets/images/amc/screen-08.jpg",
    coverTheme: "light",
    role: "Lead UI/UX Designer",
    timeline: "14 weeks",
    tools: ["Figma", "FigJam", "Information Architecture"],
    platforms: ["Admin Panel", "Receptionist Panel", "Field Engineer App"],
    summary: "End-to-end enterprise AMC suite covering warranty tracking, client proposals, contract renewals, and field service tickets.",
    challenge: "Service teams had poor visibility into expiring warranties, contract SLAs, and field engineer dispatch status.",
    solution: "Architected data-dense yet scannable dashboards for analytics, contract lifecycles, and mobile ticket resolution for field engineers.",
    highlights: [
      "Executive analytics dashboard tracking contracts, SLAs, and revenue",
      "Automated warranty, proposal, and renewal lifecycle tracking",
      "Dedicated mobile ticket workflow for on-site field engineers"
    ],
    screens: [
      {
        src: "assets/images/amc/screen-08.jpg",
        theme: "light",
        group: "Dashboard",
        title: "Executive Overview & Recent Tickets",
        caption: "Platform KPIs for items, customers, contracts, tickets, and employees with monthly trend charts."
      },
      {
        src: "assets/images/amc/screen-05.jpg",
        theme: "light",
        group: "Equipment & Warranty",
        title: "Items & Warranty Directory",
        caption: "Filterable equipment table tracking serial numbers, warranty expiry dates, and active status."
      },
      {
        src: "assets/images/amc/screen-07.jpg",
        theme: "light",
        group: "Proposals",
        title: "Proposal List & Conversion",
        caption: "Manage client AMC proposals with installation dates, status filters, and one-click contract conversion."
      },
      {
        src: "assets/images/amc/screen-04.jpg",
        theme: "light",
        group: "Proposals",
        title: "Proposal Detail Drawer",
        caption: "Side drawer displaying equipment specs, customer address, and territory manager assignment."
      },
      {
        src: "assets/images/amc/screen-03.jpg",
        theme: "light",
        group: "Tickets",
        title: "Create Service Ticket",
        caption: "Serial number lookup paired with issue categorization, priority level, and fixed service charges."
      },
      {
        src: "assets/images/amc/screen-06.jpg",
        theme: "light",
        group: "Employees",
        title: "Engineer Availability Calendar",
        caption: "Weekly dispatch calendar mapping completed, in-progress, upcoming, and available field slots."
      },
      {
        src: "assets/images/amc/screen-02.jpg",
        theme: "light",
        group: "Employees",
        title: "Engineer Service History",
        caption: "Per-engineer performance summary across installations, service calls, and blockage metrics."
      },
      {
        src: "assets/images/amc/screen-01.jpg",
        theme: "light",
        group: "Organization",
        title: "Organization & Territory Hierarchy",
        caption: "Interactive visual tree mapping territories, zones, and regional service areas."
      }
    ]
  },
  {
    id: "cafe",
    name: "Cafe Management Application",
    shortTitle: "Cafe App",
    category: "Workplace Food Ordering",
    filterGroup: "mobile",
    device: "mobile",
    color: "#F6DFD3",
    accent: "#EA580C",
    cover: "assets/images/cafe/screen-05.jpg",
    coverTheme: "dark",
    role: "UI/UX Designer",
    timeline: "6 weeks",
    tools: ["Figma", "Illustrator", "Prototyping"],
    platforms: ["Employee Ordering App", "Kitchen / Staff POS", "Sales Reports"],
    summary: "Takeaway and dine-in food ordering for corporate office food courts, complete with kitchen staff tools and daily sales reporting.",
    challenge: "Peak lunch hours created long queues at office cafeterias, leading to order errors and frustrated employees.",
    solution: "Created a fast-browse menu with dine-in vs. takeaway toggles, live order readiness alerts, and real-time kitchen & sales tools.",
    highlights: [
      "Appetizing visual menu with quick customization & cart flow",
      "Separate dine-in and takeaway pickup queue management",
      "Kitchen staff order board and automated daily sales reports"
    ],
    screens: [
      {
        src: "assets/images/cafe/screen-05.jpg",
        theme: "dark",
        group: "Onboarding",
        title: "Welcome & OTP Sign In",
        caption: "Appetizing food-first splash screen paired with quick mobile OTP authentication."
      },
      {
        src: "assets/images/cafe/screen-03.jpg",
        theme: "dark",
        group: "Ordering",
        title: "Menu Categories & Item Detail",
        caption: "Delivery vs. dine-in toggle, visual categories, prep time badges, and instant cart controls."
      },
      {
        src: "assets/images/cafe/screen-04.jpg",
        theme: "dark",
        group: "Checkout",
        title: "Coupons & Order Summary",
        caption: "Redeemable discount coupons, itemized cart breakdown, and special kitchen instructions."
      },
      {
        src: "assets/images/cafe/screen-02.jpg",
        theme: "dark",
        group: "Wallet & Profile",
        title: "Cafeteria Wallet & Side Drawer",
        caption: "Monthly spend chart, wallet top-up balance, transaction log, and slide-out account menu."
      },
      {
        src: "assets/images/cafe/screen-01.jpg",
        theme: "dark",
        group: "Order Tracking",
        title: "My Orders & Live Delivery Status",
        caption: "One-tap reorder history and step-by-step preparation and delivery progress timeline."
      }
    ]
  }
];

const EXPERIENCE = [
  {
    period: "Aug 2022 – Present",
    company: "Comorin Consulting Services",
    role: "UX/UI Designer",
    summary: "Leading end-to-end product design across healthcare, e-commerce, enterprise AMC, fitness, and consumer mobile apps.",
    highlights: [
      "Designed responsive wireframes and interactive prototypes in Figma for web and mobile, improving UX by 30%.",
      "Created user personas and journey maps, driving 20% improvement in feature adoption.",
      "Collaborated with cross-functional teams to align design with business goals, reducing delivery time by 15%.",
      "Conducted usability testing and applied user feedback to boost satisfaction and retention.",
      "Built and maintained scalable design systems and style guides for brand consistency."
    ]
  },
  {
    period: "Sep 2019 – Aug 2022",
    company: "Freelance",
    role: "Photographer",
    summary: "Freelance wedding photography and album designing for 3 years, sharpening visual composition, color grading, and client communication.",
    highlights: [
      "Freelance wedding photography and album designing for 3 years."
    ]
  }
];

const EDUCATION = [
  {
    period: "2016 – 2019",
    institution: "Anna University",
    degree: "Diploma in Electronics and Communication Engineering"
  },
  {
    period: "2016",
    institution: "Calvary Metric Higher Sec School, Kolvel",
    degree: "High School (Class X)"
  }
];

const SKILLS = [
  ["UI Design", 90],
  ["UX Design", 90],
  ["Product Design", 90],
  ["Usability Testing", 80],
  ["User Interview", 80],
  ["Survey", 50],
  ["Information Architecture", 70],
  ["Wireframe", 80],
  ["Prototyping", 90],
  ["Problem-Solving", 90],
  ["Collaboration", 90],
  ["Attention to Detail", 90]
];

const EXTRA_SKILLS = [
  "A/B Testing",
  "Responsive Design",
  "Accessibility",
  "Communication",
  "User Personas",
  "Journey Mapping"
];

const TOOLS = [
  { name: "Figma", badge: "Fg", note: "UI systems, components & interactive prototypes" },
  { name: "FigJam", badge: "Fj", note: "User flows, workshops & information architecture" },
  { name: "Adobe XD", badge: "Xd", note: "Interface design & clickable wireframes" },
  { name: "Miro", badge: "Mr", note: "Journey mapping, personas & collaborative boards" },
  { name: "Photoshop", badge: "Ps", note: "Visual assets, mockups & photo retouching" },
  { name: "Illustrator", badge: "Ai", note: "Custom icons, vector graphics & branding" }
];
