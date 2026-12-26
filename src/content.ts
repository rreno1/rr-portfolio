export const profile = {
    fullName: 'Romulo Ritz R. Renomeron Jr.',
    displayName: 'ritz reno',
    shortName: 'Ritz Renomeron',
    title: 'IT professional & freelance programmer.',
    intro: 'Based in Leyte, Philippines. I build apps for local businesses and public services, from food delivery to job search.',
    about: 'I have a degree in Information Technology and experience in IT support and teaching. I design software around the people using it. In Tabu, for example, customers follow their orders, shops manage preparation, and riders see which orders are ready for pickup. I use AI to explore solutions and debug code, and I test the results myself.',
    contactMessage: 'I’m open to IT roles and freelance software projects.',
    github: 'https://github.com/rreno1',
    photoUrl: '',
    resumeUrl: '',
    facebook: '',
    instagram: 'https://www.instagram.com/_.lumor/',
    email: 'rrenomeronjr@gmail.com',
};

export const projects = [
    {
        id: 'tabu',
        title: 'Tabu',
        category: 'Local marketplace & delivery',
        description: 'With Tabu, people in Hilongos, Leyte, can order food and drinks from local shops, pay the shop directly by QR code, and choose pickup or delivery by a Tabu rider.',
        stack: ['Laravel', 'MySQL', 'JavaScript', 'PWA'],
        image: './images/tabu-wordmark.svg',
        imageAlt: 'Tabu’s orange storefront icon and lowercase wordmark',
        url: 'https://tabuph.online/',
        status: 'Live',
        note: '',
    },
    {
        id: 'peso',
        title: 'PESO Hilongos',
        category: 'Public employment services',
        description: 'People looking for work in Hilongos can browse local job openings in one place. Employment office staff use the portal to post vacancies and update listings.',
        stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
        image: './images/peso-homepage.jpg',
        imageAlt: 'Homepage photograph used by PESO Hilongos',
        url: 'https://pesohilongos.com',
        status: 'Live staging',
        note: 'Staging preview — please do not submit real personal data.',
    },
    {
        id: 'cyberscout',
        title: 'RR:CyberScout Field Deck',
        category: 'Offline-first field companion',
        description: 'Once you set up CyberScout, you can read field guides, search the encyclopedia, and open saved documents offline. Maps and GPS tools need a connection.',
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
        category: 'Personal finance & tasks',
        description: 'Compi keeps wallets, recurring bills, and tasks together on your phone. You can check balances and record expenses offline, with your records encrypted on the device.',
        stack: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
        image: './images/compi-monochrome-cover.svg',
        imageAlt: 'White Compi companion logo on a black background',
        url: 'https://compi-psi.vercel.app/',
        status: 'Android beta',
        note: '',
    },
    {
        id: 'ritz-capstone-hub',
        title: 'Ritz Capstone Hub',
        category: 'Capstone advisory management',
        description: 'Students can check announcements, tasks, and outstanding balances in one place. Their adviser uses the same portal to manage groups and record payments.',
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
        description: 'I’m building WoahTur for water refilling stations. Staff can claim incoming orders, follow each delivery, and record the cash collected at the door.',
        stack: ['Laravel', 'PHP', 'Tailwind CSS', 'JavaScript'],
        image: './images/woahtur-cover.svg',
        imageAlt: 'Illustrated water droplet and ripple cover for WoahTur',
        url: '',
        status: 'Ongoing project',
        note: '',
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
        description: 'I turn project requirements into working software and guide students through implementation, testing, and debugging.',
    },
    {
        title: 'IT Instructor',
        organization: 'MLG College of Learning Inc.',
        period: 'Jun – Nov 2026',
        description: 'I taught introductory computing, computer systems servicing, media literacy, and graphic design.',
    },
];

export const credentials = [
    { title: 'Bachelor of Science in Information Technology', issuer: 'MLG College of Learning Inc.', date: '2026', kind: 'degree', label: 'Undergraduate degree' },
    { title: 'Civil Service Professional Eligibility', issuer: 'Civil Service Commission', date: '2026', kind: 'eligibility', label: 'Eligibility' },
    { title: 'Computer Systems Servicing', issuer: 'Technical Education and Skills Development Authority (TESDA)', date: '2024', kind: 'certificate', label: 'NC II' },
    { title: 'Programming (Java)', issuer: 'Technical Education and Skills Development Authority (TESDA)', date: '2024', kind: 'certificate', label: 'NC III' },
];

export const reviewEmail = 'rrenomeronjr@gmail.com';
