import { Code2, Server, Network, Database } from 'lucide-react';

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
        icon: Code2,
        items: ['Laravel', 'PHP', 'React', 'TypeScript', 'HTML & CSS'],
    },
    {
        title: 'IT infrastructure',
        icon: Server,
        items: ['Windows', 'Windows Server', 'Virtualization', 'IT support'],
    },
    {
        title: 'Networking',
        icon: Network,
        items: ['TCP/IP', 'LAN', 'DNS & DHCP', 'File & printer sharing'],
    },
    {
        title: 'Data & automation',
        icon: Database,
        items: ['MySQL', 'SQL', 'AI-assisted development & testing', 'n8n'],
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
    { title: 'BS Information Technology', issuer: 'MLG College of Learning Inc.', date: '2026', kind: 'degree' },
    { title: 'Civil Service Professional Eligibility', issuer: 'Civil Service Commission', date: '2026', kind: 'certificate' },
    { title: 'NC II Computer Systems Servicing', issuer: 'TESDA', date: '', kind: 'certificate' },
    { title: 'NC III Programming (Java)', issuer: 'TESDA', date: '', kind: 'certificate' },
];
