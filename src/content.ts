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
        description: 'I built CyberScout as a field reference you can use when the internet drops. The encyclopedia, practical guides, saved documents, and utilities work offline after setup; maps and GPS tools need a connection.',
        stack: ['React', 'TypeScript', 'IndexedDB', 'Service Worker'],
        image: './images/cyberscout-logo.png',
        imageAlt: 'White RR:CyberScout Field Deck logo on black',
        url: 'https://rr-cyberscout.vercel.app/',
        status: 'v1.0 released',
        note: '',
    },
    {
        id: 'compi',
        title: 'Compi',
        category: 'Personal companion',
        description: 'I built Compi to make money and tasks easier to keep track of. You can manage wallets and recurring bills offline, keep records encrypted on your phone, and use optional on-device AI to ask about them.',
        stack: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
        image: './images/compi-monochrome-cover.svg',
        imageAlt: 'White Compi companion logo on a black background',
        url: 'https://compi-psi.vercel.app/',
        status: 'Android beta',
        note: '',
    },
    {
        id: 'tabo',
        title: 'Tabo',
        category: 'Local food ordering',
        description: 'I’m building Tabo to make ordering from neighborhood food shops easier. Customers can browse menus and choose pickup or delivery handled by the shop.',
        stack: ['JavaScript', 'HTML & CSS', 'Supabase'],
        image: './images/tabo-cover.svg',
        imageAlt: 'Illustration of a neighborhood food stall with a striped awning',
        url: 'https://brilliant-wheat-finch-83.hostingersite.com/',
        status: 'Ongoing project',
        note: '',
    },
    {
        id: 'ritz-capstone-hub',
        title: 'Ritz Capstone Hub',
        category: 'Capstone advisory management',
        description: 'I built Capstone Hub to give students and their adviser one place to stay organized. Students can check announcements, tasks, and what they owe, while the adviser can manage groups and track payments.',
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
        description: 'I’m building WoahTur to help a water refilling station handle orders from start to finish. Staff can claim orders, track deliveries, and record cash collected at delivery.',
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
        description: 'I built PESO Hilongos to make local job openings easier to find. Job seekers can browse vacancies in one place, and PESO staff can manage postings from the same portal.',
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
