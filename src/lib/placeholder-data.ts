// This file is now primarily for providing initial data to the context.
// The application state will manage changes from here on.

export const initialProjects = [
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

export const initialConversations = [
    {
      id: 'convo-1',
      applicantName: 'John Smith',
      applicantAvatar: 'https://picsum.photos/seed/applicant1/40/40',
      projectName: 'AI-Powered Personal Finance Advisor',
      messages: [
        { id: 'msg-1', sender: 'them', text: 'Hello! I am very interested in your AI Finance Advisor project. My background in machine learning and Python seems like a great fit.', timestamp: '10:30 AM' },
        { id: 'msg-2', sender: 'me', text: "Hi John, thanks for reaching out. Your experience does look promising. Could you tell me more about your work with financial data?", timestamp: '10:32 AM' },
        { id: 'msg-3', sender: 'them', text: "Certainly! At my previous role at QuantCorp, I developed several predictive models for stock market trends, which reduced prediction errors by 15%.", timestamp: '10:35 AM' },
      ],
    },
    {
      id: 'convo-2',
      applicantName: 'Emily White',
      applicantAvatar: 'https://picsum.photos/seed/applicant2/40/40',
      projectName: 'Sustainable Packaging Marketplace',
      messages: [
        { id: 'msg-4', sender: 'them', text: "Hi there! I'm a full-stack developer with a passion for sustainability. I'd love to contribute to the EcoPack marketplace.", timestamp: '11:05 AM' },
      ],
    },
     {
      id: 'convo-3',
      applicantName: 'David Chen',
      applicantAvatar: 'https://picsum.photos/seed/applicant3/40/40',
      projectName: 'AI-Powered Personal Finance Advisor',
      messages: [
        { id: 'msg-5', sender: 'them', text: 'Hey, I saw your project listing and it aligns perfectly with my career goals. I have 5 years of experience building scalable apps with React Native.', timestamp: 'Yesterday' },
        { id: 'msg-6', sender: 'me', text: 'Hi David, great to hear. Do you have a portfolio you could share?', timestamp: 'Yesterday' },
      ],
    },
  ];
