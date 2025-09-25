export const user = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/user-avatar/100/100',
  profile: {
    name: 'Alex Doe',
    startup: 'Innovate Inc.',
    experience: '5 years as a full-stack developer at a FAANG company.',
    skills: 'React, Node.js, Python, AWS, System Design',
    lookingFor: 'A co-founder with a strong background in marketing and business development.',
    startupDescription: 'A platform to connect local farmers directly with consumers using a subscription model.',
    college: 'Stanford University',
    companies: 'Google, Facebook',
  },
};

export const projects = [
  {
    id: '1',
    title: 'AI-Powered Personal Finance Advisor',
    company: 'FinTech Innovations',
    logoUrl: 'https://picsum.photos/seed/fintech-logo/100/100',
    description: 'A mobile app that uses AI to provide personalized financial advice and automated investment strategies. We aim to democratize wealth management for millennials.',
    skills: ['React Native', 'Python', 'Machine Learning', 'Firebase'],
    incentives: 'Equity, Co-founder',
    location: 'San Francisco, CA',
    industry: 'FinTech'
  },
  {
    id: '2',
    title: 'Sustainable Packaging Marketplace',
    company: 'EcoPack',
    logoUrl: 'https://picsum.photos/seed/ecopack-logo/100/100',
    description: 'An e-commerce platform connecting businesses with suppliers of eco-friendly packaging materials. Our mission is to reduce plastic waste globally.',
    skills: ['Shopify API', 'React', 'Node.js', 'Supply Chain'],
    incentives: 'Equity',
    location: 'Remote',
    industry: 'Sustainability'
  },
  {
    id: '3',
    title: 'VR Language Learning Platform',
    company: 'LingoVR',
    logoUrl: 'https://picsum.photos/seed/lingovr-logo/100/100',
    description: 'Immersive language learning through virtual reality. Practice conversations with AI-powered avatars in realistic scenarios. Looking for a Unity developer.',
    skills: ['Unity', 'C#', 'VR/AR', 'Natural Language Processing'],
    incentives: 'Partnership',
    location: 'New York, NY',
    industry: 'EdTech'
  },
  {
    id: '4',
    title: 'Decentralized Social Media Network',
    company: 'DeSoNet',
    logoUrl: 'https://picsum.photos/seed/desonet-logo/100/100',
    description: 'A next-gen social media platform built on blockchain, giving users control over their data and content monetization. Seeking a blockchain expert.',
    skills: ['Solidity', 'Web3.js', 'IPFS', 'GraphQL'],
    incentives: 'Equity, Co-founder',
    location: 'Remote',
    industry: 'Web3'
  },
  {
    id: '5',
    title: 'IoT Home Gardening System',
    company: 'GreenThumb',
    logoUrl: 'https://picsum.photos/seed/greenthumb-logo/100/100',
    description: 'Smart automated gardening system for urban dwellers. Our IoT device monitors plant health and automates watering and lighting.',
    skills: ['IoT', 'Raspberry Pi', 'Python', 'React Native'],
    incentives: 'Stipend, Equity',
    location: 'Austin, TX',
    industry: 'Hardware'
  },
  {
    id: '6',
    title: 'HealthTech Wearable for Seniors',
    company: 'Guardian',
    logoUrl: 'https://picsum.photos/seed/guardian-logo/100/100',
    description: 'A wearable device for elderly individuals that detects falls, monitors vitals, and provides an emergency response system. We want to help seniors live independently and safely.',
    skills: ['Embedded Systems', 'C++', 'Bluetooth', 'Healthcare APIs'],
    incentives: 'Co-founder',
    location: 'Boston, MA',
    industry: 'HealthTech'
  },
];

export const myApplications = [
    { ...projects[1], status: 'Viewed' },
    { ...projects[3], status: 'Pending' },
];

export const savedProjects = [
    projects[0],
    projects[4],
];
