// This file is now primarily for providing initial data to the context.
// The application state will manage changes from here on.

export const initialProjects = [
    {
      id: '1',
      title: 'AI-Powered Personal Finance Advisor',
      company: 'FinTech Innovations',
      logoUrl: 'https://picsum.photos/seed/1/100/100',
      description: 'A mobile application that uses machine learning to provide personalized financial advice, budgeting tools, and investment recommendations. We aim to democratize wealth management for everyone.',
      skills: ['React Native', 'Python', 'Machine Learning', 'Firebase', 'UI/UX Design'],
      incentives: ['equity', 'co-founder'],
      location: 'San Francisco, CA',
      industry: 'FinTech',
      teamSize: 3,
      stage: 'MVP' as 'Idea' | 'MVP' | 'Launched',
    },
    {
      id: '2',
      title: 'Sustainable E-commerce Marketplace',
      company: 'EcoFriendly Goods',
      logoUrl: 'https://picsum.photos/seed/2/100/100',
      description: 'An online marketplace dedicated to connecting consumers with brands that prioritize sustainability and ethical production. Our platform vets each seller to ensure they meet our high standards for environmental impact.',
      skills: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe API', 'Marketing'],
      incentives: ['stipend', 'equity'],
      location: 'Remote',
      industry: 'E-commerce',
      teamSize: 5,
      stage: 'Launched' as 'Idea' | 'MVP' | 'Launched',
    },
    {
      id: '3',
      title: 'VR Language Learning Platform',
      company: 'ImmerseLang',
      logoUrl: 'https://picsum.photos/seed/3/100/100',
      description: 'Learn a new language by immersing yourself in virtual reality conversations with AI-powered tutors. Practice real-life scenarios like ordering coffee or navigating a new city.',
      skills: ['Unity', 'C#', 'Natural Language Processing', 'VR Development'],
      incentives: ['co-founder'],
      location: 'New York, NY',
      industry: 'EdTech',
      teamSize: 2,
      stage: 'Idea' as 'Idea' | 'MVP' | 'Launched',
    },
    {
      id: '4',
      title: 'Community Health & Wellness App',
      company: 'WellConnect',
      logoUrl: 'https://picsum.photos/seed/4/100/100',
      description: 'A platform that connects users with local fitness groups, wellness coaches, and mental health resources. Fostering a supportive community to help people achieve their health goals together.',
      skills: ['Flutter', 'Firebase', 'Google Maps API', 'Community Management'],
      incentives: ['equity', 'partnership'],
      location: 'Austin, TX',
      industry: 'HealthTech',
      teamSize: 4,
      stage: 'MVP' as 'Idea' | 'MVP' | 'Launched',
    }
];

export const initialConversations = [
    {
        id: 'convo1',
        applicantName: 'Alice Johnson',
        applicantAvatar: 'https://picsum.photos/seed/alice/100/100',
        projectName: 'AI-Powered Personal Finance Advisor',
        messages: [
            { id: 'msg1', sender: 'them', text: 'Hi, I saw your project and I\'m very interested. My background in machine learning and finance seems like a perfect fit.', timestamp: '10:30 AM' },
            { id: 'msg2', sender: 'me', text: 'Thanks for reaching out, Alice! Could you tell me more about your experience with recommendation engines?', timestamp: '10:32 AM' },
        ]
    },
    {
        id: 'convo2',
        applicantName: 'Bob Williams',
        applicantAvatar: 'https://picsum.photos/seed/bob/100/100',
        projectName: 'Sustainable E-commerce Marketplace',
        messages: [
            { id: 'msg3', sender: 'them', text: 'Hello! I\'m a full-stack developer with a passion for sustainability. I\'d love to contribute to your marketplace.', timestamp: 'Yesterday' },
        ]
    }
];

    