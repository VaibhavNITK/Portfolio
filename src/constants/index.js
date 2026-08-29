import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const personalInfo = {
    name: "Vaibhav Agrawal",
    title: "Software Engineer @ D. E. Shaw & Co. | Ex-Microsoft Intern | NITK CSE '25",
    tagline: "Building high-throughput microservices, sub-microsecond trading engines, & financial allocation platforms.",
    location: "Hyderabad, India",
    email: "vaibhavagarwal693@gmail.com",
    phone: "+91 7480048186",
    github: "https://github.com/VaibhavNITK",
    linkedin: "https://www.linkedin.com/in/vaibhav-agrawal/",
    university: "National Institute of Technology Karnataka (NITK) Surathkal",
    degree: "B.Tech in Computer Science and Engineering",
    gradYear: "2021 – 2025",
    bioParagraphs: [
        "In the fast-paced realm of software engineering, I bridge high-throughput backend microservices with quantitative system architecture and responsive UI platforms. Hailing from India, I am a CSE graduate from NITK Surathkal and currently work as a Software Engineer at D. E. Shaw & Co., having previously interned at Microsoft.",
        "Beyond writing clean code and solving complex algorithmic challenges, I am an avid sports enthusiast! Whether it's playing table tennis, badminton, staying active with long runs and walks, or engaging in strategic mind games, sports keep my focus sharp and energy vibrant.",
        "My approach to engineering is driven by curiosity, mathematical precision, and continuous learning — blending deep computer science fundamentals with low-latency algorithmic engineering."
    ]
};

export const interestsAndHobbies = [
    {
        name: "Sports & Fitness",
        icon: "🏓",
        description: "Enthusiastic about Table Tennis, Badminton, and endurance running. Staying active fuels mental clarity and discipline.",
        tags: ["Table Tennis", "Badminton", "Running & Long Walks"]
    },
    {
        name: "Competitive Problem Solving",
        icon: "🧩",
        description: "Codeforces Expert (1704) & LeetCode Knight (2067). Passionate about algorithmic efficiency, math, and logic puzzles.",
        tags: ["Codeforces Expert", "LeetCode Knight", "Data Structures"]
    },
    {
        name: "Quant & Low-Latency Systems",
        icon: "⚡",
        description: "Building low-latency Limit Order Books, financial tranche engines, and high-concurrency microservices.",
        tags: ["Limit Order Book", "C++ HFT", "Financial Tech"]
    },
    {
        name: "Mentorship & Community",
        icon: "🤝",
        description: "Mentored 60+ junior engineers in Data Structures and OOP design at IEEE Computer Society NITK.",
        tags: ["IEEE Mentorship", "WEC NITK", "Hackathons"]
    }
];

export const cpRatings = [
    {
        platform: "Codeforces",
        title: "Expert",
        rating: "1704",
        color: "from-blue-600 to-indigo-700",
        badgeBg: "bg-blue-100 text-blue-800 border-blue-300",
        link: "https://codeforces.com/profile/fastenstar"
    },
    {
        platform: "LeetCode",
        title: "Knight",
        rating: "2067",
        color: "from-amber-500 to-orange-600",
        badgeBg: "bg-amber-100 text-amber-800 border-amber-300",
        link: "https://leetcode.com/Vaib_Agar/"
    },
    {
        platform: "CodeChef",
        title: "4★ Star",
        rating: "1880",
        color: "from-purple-600 to-pink-600",
        badgeBg: "bg-purple-100 text-purple-800 border-purple-300",
        link: "https://www.codechef.com/users/vaibhav_794"
    },
    {
        platform: "GeeksforGeeks",
        title: "5★ Star",
        rating: "2002",
        color: "from-emerald-600 to-teal-700",
        badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-300",
        link: "https://www.geeksforgeeks.org/profile/vaibhavagwsx1?tab=activity"
    }
];

export const honorsAndRanks = [
    {
        title: "AIR 6 in SNST",
        detail: "Out of 45,000+ candidates nationwide",
        category: "National Honor"
    },
    {
        title: "Rank 2nd in CP League",
        detail: "WEC NITK Competitive Programming League",
        category: "University Rank"
    }
];

export const robustSkills = [
    {
        category: "Languages",
        name: "C++ (C++17/20)",
        proficiency: 95,
        imageUrl: javascript,
        level: "Expert",
        experience: "4+ years • Quant Trading Systems, HFT & CP"
    },
    {
        category: "Languages",
        name: "Python",
        proficiency: 92,
        imageUrl: nodejs,
        level: "Advanced",
        experience: "3+ years • Microservices & Automation"
    },
    {
        category: "Languages",
        name: "TypeScript",
        proficiency: 90,
        imageUrl: typescript,
        level: "Advanced",
        experience: "2+ years • Enterprise Web & React UI"
    },
    {
        category: "Languages",
        name: "JavaScript (ES6+)",
        proficiency: 92,
        imageUrl: javascript,
        level: "Advanced",
        experience: "3+ years • Web & Event-Driven Apps"
    },
    {
        category: "Languages",
        name: "SQL",
        proficiency: 88,
        imageUrl: mongodb,
        level: "Advanced",
        experience: "2+ years • Query Tuning & Schema Migration"
    },
    {
        category: "Languages",
        name: "Shell Scripting",
        proficiency: 85,
        imageUrl: git,
        level: "Advanced",
        experience: "2+ years • CLI Tools & Linux Automation"
    },
    {
        category: "Frameworks & Frontend",
        name: "React.js",
        proficiency: 92,
        imageUrl: react,
        level: "Advanced",
        experience: "3+ years • Stateful Single Page Apps"
    },
    {
        category: "Frameworks & Frontend",
        name: "Zustand & Redux",
        proficiency: 90,
        imageUrl: redux,
        level: "Advanced",
        experience: "State Management & Caching"
    },
    {
        category: "Frameworks & Frontend",
        name: "Tailwind CSS & Fluent UI",
        proficiency: 88,
        imageUrl: tailwindcss,
        level: "Advanced",
        experience: "Responsive UI & Design Systems"
    },
    {
        category: "Backend & Databases",
        name: "Node.js & Express",
        proficiency: 88,
        imageUrl: express,
        level: "Advanced",
        experience: "REST APIs & Middleware Services"
    },
    {
        category: "Backend & Databases",
        name: "SQL Server & MongoDB",
        proficiency: 86,
        imageUrl: mongodb,
        level: "Advanced",
        experience: "Relational & Document Databases"
    },
    {
        category: "Backend & Databases",
        name: "Redis & Memcached",
        proficiency: 85,
        imageUrl: express,
        level: "Advanced",
        experience: "High-Throughput In-Memory Caching"
    },
    {
        category: "Tools & DevOps",
        name: "Git & GitHub",
        proficiency: 90,
        imageUrl: git,
        level: "Advanced",
        experience: "Version Control & Team Collaboration"
    },
    {
        category: "Tools & DevOps",
        name: "Docker & Linux",
        proficiency: 85,
        imageUrl: git,
        level: "Advanced",
        experience: "Containerization & POSIX Environments"
    },
    {
        category: "Tools & DevOps",
        name: "CMake & Postman",
        proficiency: 84,
        imageUrl: contact,
        level: "Advanced",
        experience: "C++ Build Chains & API Testing"
    }
];

export const coreCSFundamentals = [
    { name: "Data Structures & Algorithms", level: "Expert", desc: "Tree/Graph Traversal, Dynamic Programming, Segment Trees, Limit Order Books" },
    { name: "Operating Systems", level: "Advanced", desc: "Memory Management (MFT/MVT), Process Synchronization, File Systems" },
    { name: "Computer Networks", level: "Advanced", desc: "TCP/IP, OSI Layers, Telemetry APIs, Socket Communication" },
    { name: "DBMS & Multithreading", level: "Advanced", desc: "ACID Properties, Concurrency Control, Lock-Free Queues, Thread Pools" }
];

export const skills = robustSkills;

export const experiences = [
    {
        title: "Software Engineer, ABS Technology (MTS)",
        company_name: "D. E. Shaw & Co.",
        location: "Hyderabad, India",
        icon: meta,
        iconBg: "#0052cc",
        date: "June 2025 – Present",
        type: "Full-Time",
        points: [
            "Built and shipped full-stack features for a structured-credit portfolio management platform (Python microservices + React/TypeScript UI), including a junior-to-senior tranche waterfall allocation engine for credit-linked notes that replaced a pro-rata model — backed by 39 unit tests and a financial methodology signed off by desk stakeholders.",
            "Led a production data migration remapping 14,600+ credit obligations across 34 deals to a new industry-classification taxonomy, achieving 99.98% resolution in an atomic 253-row push while safeguarding downstream private-issuer attribute pipelines.",
            "Drove end-to-end QA and bug remediation across portfolio and deal-management tools — resolving 100% of PnL reconciliation, aggregation, and caching defects — and coordinated cross-functional data cleanups with Middle Office and Financial Resources teams."
        ],
        tags: ["Python Microservices", "React", "TypeScript", "Waterfall Engine", "Data Migration", "Financial Tech"]
    },
    {
        title: "Software Engineer Intern",
        company_name: "Microsoft",
        location: "Hyderabad, India",
        icon: tesla,
        iconBg: "#00a4ef",
        date: "May 2024 – July 2024",
        type: "Internship",
        points: [
            "Designed and built the 'Storage Tab' analytics module in SharePoint Online for 30,000+ SMB & SMC tenants, addressing 79 PB out of 82 PB in storage overage to drive tenant monetization.",
            "Integrated high-throughput MAC-to-SPAC backend telemetry APIs with React and Redux UI modules, increasing annual overage detection efficiency by 140% YoY.",
            "Optimized client-side payload parsing and state caching using Fluent UI, maintaining responsive UI interactions (<50ms render) across 10,000+ tenant data rows."
        ],
        tags: ["SharePoint Online", "React", "Redux", "Fluent UI", "Telemetry APIs", "<50ms Render Performance"]
    },
    {
        title: "Website Lead",
        company_name: "Incident (NITK Cultural Fest)",
        location: "Surathkal, India",
        icon: starbucks,
        iconBg: "#7c3aed",
        date: "Dec 2024 – March 2025",
        type: "Lead Role",
        points: [
            "Directed frontend development for South India's largest college fest portal serving 30,000+ users, optimizing page performance and asset bundling across 4 primary traffic routes.",
            "Implemented dynamic event schedule filtering and modular component layouts, achieving sub-100ms client-side route transitions during peak traffic surges across 50+ events."
        ],
        tags: ["React", "Performance Tuning", "Sub-100ms Routing", "30k+ Active Users", "Modular Architecture"]
    }
];

export const education = {
    institution: "National Institute of Technology Karnataka (NITK)",
    location: "Surathkal, India",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    period: "2021 – 2025",
    highlights: [
        "Specialized in Core CS: Data Structures, Algorithms, OS, DBMS, Networks, Multithreading",
        "AIR 6 in SNST out of 45,000+ candidates",
        "Rank 2nd in CP League by WEC NITK",
        "Active leader in IEEE Computer Society and Web Enthusiasts Club (WEC)"
    ]
};

export const leadership = [
    {
        organization: "IEEE Computer Society NITK Surathkal",
        role: "Executive Member",
        period: "2022 – 2025",
        points: [
            "Mentored 60+ junior engineers in weekly hands-on sessions covering OOP design and Data Structures."
        ]
    },
    {
        organization: "Web Enthusiasts Club (WEC NITK)",
        role: "Student Member",
        period: "2021 – 2025",
        points: [
            "Authored API-based competitive coding challenges for Silicon Maze 24-hour hackathon, evaluating 200+ submissions."
        ]
    }
];

export const projects = [
    {
        iconUrl: estate,
        theme: 'btn-back-black',
        name: 'High-Frequency Limit Order Book Engine',
        period: '2026',
        tech: ['C++', 'Multithreading', 'Quant Trading', 'GoogleTest'],
        description: 'Designed and implemented an ultra-low latency C++ Limit Order Book matching engine for algorithmic high-frequency trading. Supports sub-microsecond limit & market order placement, cancellation, price-time priority execution, double-linked list depth tracking, and comprehensive unit tests.',
        link: 'https://github.com/VaibhavNITK/limit_order_book',
        featured: true,
        metrics: 'Sub-Microsecond Order Matching | C++ HFT Engine'
    },
    {
        iconUrl: pricewise,
        theme: 'btn-back-blue',
        name: 'GeoPulse Quant Intelligence Suite',
        period: '2024 – 2025',
        tech: ['Python', 'Node.js', 'REST API', 'TCP Probe', 'Leaflet.js'],
        description: 'High-performance network intelligence & geolocation engine with CLI and web dashboard. Features TCP round-trip latency benchmarking, reverse DNS PTR resolution, BGP ASN analysis, and multi-provider REST failover API.',
        link: 'https://github.com/VaibhavNITK/geopulse-cli',
        featured: true,
        metrics: 'TCP Latency Benchmarking | Multi-Provider Failover'
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Codebook Platform',
        period: '2023',
        tech: ['React', 'Node.js', 'Express', 'WebRTC APIs'],
        description: 'CodeBook: A dynamic platform tracking upcoming coding contests via integrated APIs, with embedded mock interview video calls and refined UI enhancements for Codeforces submissions to elevate competitive programming performance.',
        link: 'https://github.com/IEEE-Codebook',
        featured: true,
        metrics: 'Live Contest API | Video Mock Interviews'
    },
    {
        iconUrl: car,
        theme: 'btn-back-orange',
        name: 'Career Climb Application',
        period: '2023',
        tech: ['React', 'Express', 'JWT', 'MongoDB'],
        description: 'Crafted CareerClimb, a comprehensive web app enabling user, POC, and admin views for streamlined company interactions. Admins handle onboarding while JWT & cookies ensure robust privacy and secure authentication.',
        link: 'https://github.com/VaibhavNITK/CarrerClimb',
        featured: false,
        metrics: 'Role-Based Access | JWT Auth'
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'OS Memory & File System Simulator',
        period: '2023',
        tech: ['C++', 'OS Fundamentals', 'Algorithms'],
        description: 'Showcased adeptness in memory management, implementing MFT/MVT techniques and diverse allocation algorithms (first fit, best fit, worst fit, next fit) along with indexed sequential & contiguous file systems.',
        link: 'https://github.com/VaibhavNITK/OS_Simulator',
        featured: false,
        metrics: 'MFT/MVT Memory & File Engine'
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-yellow',
        name: 'Go Local - Local Store Explorer',
        period: '2023',
        tech: ['React', 'Geolocation API', 'Express'],
        description: 'Experience local shopping redefined: search nearby shops, check real-time item availability, and make informed choices without physical store visits using location tracking.',
        link: 'https://github.com/IEEE-GoLocal',
        featured: false,
        metrics: 'Real-time Item & Location Check'
    },
    {
        iconUrl: estate,
        theme: 'btn-back-black',
        name: '3D Interactive Developer Portfolio',
        period: '2026',
        tech: ['React', 'Three.js', 'Tailwind CSS', 'Vite', 'WebGL'],
        description: 'Immersive 3D portfolio platform built with React, Three.js, React Three Fiber, Tailwind CSS, and Web Analytics. Features dynamic 3D theme lighting (4 Themes), live HFT order book simulator, and Cmd+K command palette.',
        link: 'https://github.com/VaibhavNITK/Portfolio',
        featured: true,
        metrics: '60 FPS 3D WebGL Engine | 4-Theme System'
    }
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/VaibhavNITK',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/vaibhav-agrawal/',
    }
];