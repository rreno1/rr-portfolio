export const profile = {
    fullName: 'Romulo Ritz R. Renomeron Jr.',
    displayName: 'ritz reno',
    shortName: 'Ritz Renomeron',
    title: 'IT professional & freelance programmer.',
    intro: 'Based in Leyte, Philippines. I build software and help people make better use of technology.',
    about: 'I’m a BS Information Technology graduate with experience in software development, IT support and teaching. AI is a major part of how I develop software. It helps me turn requirements into working systems faster, explore solutions and debug problems, while I guide the system design and implementation.',
    contactMessage: 'Open to IT and software development opportunities.',
    github: 'https://github.com/rreno1',
    photoUrl: '',
    resumeUrl: '',
    facebook: '',
    instagram: 'https://www.instagram.com/_.lumor/',
    email: 'rrenomeronjr@gmail.com',
};

export const projects = [
    {
        id: 'cyberscout',
        title: 'RR:CyberScout Field Deck',
        category: 'Offline-first field companion',
        description: 'An installable field reference I built for practical use, even when the internet drops. In v1.0, the Encyclopedia, Agriculture, First Aid, Handyman guides, saved documents, and utilities work offline after setup. Maps and GPS tools use an internet connection; AI chat is still in development.',
        stack: ['React', 'TypeScript', 'IndexedDB', 'Service Worker'],
        image: './images/cyberscout-cover.svg',
        imageAlt: 'Illustration of an open field guide and a document with a green checkmark',
        url: 'https://rr-cyberscout.vercel.app/',
        status: 'v1.0 released',
        note: '',
    },
    {
        id: 'compi',
        title: 'Compi',
        category: 'Personal companion',
        description: 'My personal companion app for managing everyday life in one place. I use it to track my finances, manage household inventory, save recipes, and organize my daily activities and tasks. It includes an AI assistant to help manage records, and the web app is also available for others to use.',
        stack: ['React', 'TypeScript', 'React Native', 'Firebase', 'Gemini'],
        image: './images/compi-monochrome-cover.svg',
        imageAlt: 'White Compi companion logo on a black background',
        url: 'https://mi-compi.web.app',
        status: 'Live web app',
        note: '',
    },
    {
        id: 'tabo',
        title: 'Tabo',
        category: 'Local food ordering',
        description: 'A mobile-first marketplace for ordering from neighborhood food shops. Customers browse menus and order for pickup or shop-managed delivery.',
        stack: ['JavaScript', 'HTML & CSS', 'Supabase'],
        image: './images/tabo-cover.svg',
        imageAlt: 'Illustration of a neighborhood food stall with a striped awning',
        url: 'https://tabo-web-pi.vercel.app/',
        status: 'Ongoing project',
        note: '',
    },
    {
        id: 'ritz-capstone-hub',
        title: 'Ritz Capstone Hub',
        category: 'Capstone advisory management',
        description: 'A centralized advisory portal for managing capstone groups, tasks, milestones, Gantt timelines, advisory sessions, and payments, with a private, group-aware AI assistant.',
        stack: ['React', 'TypeScript', 'Firebase', 'Gemini'],
        image: './images/capstone-hub-cover.svg',
        imageAlt: 'Illustrated project timeline and progress tracking cover for Ritz Capstone Hub',
        url: '',
        status: 'Restricted access',
        note: '',
    },
    {
        id: 'woahtur',
        title: 'WoahTur',
        category: 'Water refilling station management',
        description: 'A water refilling station system for managing customer orders, deliveries, cash-on-delivery payments, and station operations. Currently developing and refining the MVP.',
        stack: ['Laravel', 'PHP', 'Tailwind CSS', 'JavaScript'],
        image: './images/woahtur-cover.svg',
        imageAlt: 'Illustrated water droplet and ripple cover for WoahTur',
        url: '',
        status: 'Ongoing project',
        note: '',
    },
    {
        id: 'peso',
        title: 'PESO Hilongos',
        category: 'Public employment services',
        description: 'A digital employment portal for PESO Hilongos, built to connect job seekers with employment opportunities and support office workflows.',
        stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
        image: './images/peso-homepage.jpg',
        imageAlt: 'Homepage photograph used by PESO Hilongos',
        url: 'https://pesohilongos.com',
        status: 'Live staging',
        note: 'Staging preview — please do not submit real personal data.',
    },
];

export const skills = [
    {
        title: 'Systems development',
        items: ['Laravel', 'PHP', 'React', 'TypeScript', 'HTML & CSS'],
    },
    {
        title: 'IT infrastructure',
        items: ['Windows', 'Windows Server', 'Virtualization', 'IT support'],
    },
    {
        title: 'Networking',
        items: ['TCP/IP', 'LAN', 'DNS & DHCP', 'File & printer sharing'],
    },
    {
        title: 'Data & automation',
        items: ['MySQL', 'SQL', 'AI-assisted development & testing'],
    },
];

export const experience = [
    {
        title: 'Freelance Programmer & Technical Adviser',
        organization: 'Independent capstone development engagements',
        period: '2026 – Present',
        description: 'Develop software from documented capstone requirements and provide technical guidance throughout implementation and testing.',
    },
    {
        title: 'IT Instructor',
        organization: 'MLG College of Learning Inc.',
        period: 'Jun – Nov 2026',
        description: 'Taught computing, computer systems servicing, media literacy and graphic design.',
    },
];

export const credentials = [
    { title: 'Bachelor of Science in Information Technology', issuer: 'MLG College of Learning Inc.', date: '2026', kind: 'degree', label: 'Undergraduate degree' },
    { title: 'Civil Service Professional Eligibility', issuer: 'Civil Service Commission', date: '2026', kind: 'eligibility', label: 'Eligibility' },
    { title: 'Computer Systems Servicing', issuer: 'Technical Education and Skills Development Authority (TESDA)', date: '2024', kind: 'certificate', label: 'NC II' },
    { title: 'Programming (Java)', issuer: 'Technical Education and Skills Development Authority (TESDA)', date: '2024', kind: 'certificate', label: 'NC III' },
];

export const reviewEmail = 'rrenomeronjr@gmail.com';
