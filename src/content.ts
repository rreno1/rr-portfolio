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
    email: '',
};

export const projects = [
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

// Temporary fictional reviews for testing. Replace with genuine, consented reviews before launch.
export const reviews: { name: string; relationship: string; message: string }[] = [
    {
        name: 'Sample reviewer 01',
        relationship: 'Former student · Demo review',
        message: 'Explains technical concepts clearly and makes challenging topics easier to understand.',
    },
    {
        name: 'Sample reviewer 02',
        relationship: 'Client · Demo review',
        message: 'Communicates well and takes the time to understand the requirements of a project.',
    },
    {
        name: 'Sample reviewer 03',
        relationship: 'Project collaborator · Demo review',
        message: 'Provides practical guidance throughout development, testing and implementation.',
    },
    {
        name: 'Sample reviewer 04',
        relationship: 'Colleague · Demo review',
        message: 'Approaches technical problems thoughtfully and is open to feedback.',
    },
];
