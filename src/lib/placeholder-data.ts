
// This file is now primarily for providing initial data to the context.
// The application state will manage changes from here on.
import type { UserProfile, Conversation } from "@/context/app-context";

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

export const initialConversations: Conversation[] = [
    {
        id: 'convo1',
        applicantName: 'Alice Johnson',
        applicantAvatar: 'https://picsum.photos/seed/alice/100/100',
        projectName: 'AI-Powered Personal Finance Advisor',
        messages: [
            { id: 'msg1', sender: 'them', text: 'Hi, I saw your project and I\'m very interested. My background in machine learning and finance seems like a perfect fit.', timestamp: '10:30 AM' },
            { id: 'msg2', sender: 'me', text: 'Thanks for reaching out, Alice! Could you tell me more about your experience with recommendation engines?', timestamp: '10:32 AM' },
        ],
        personId: 'alice@example.com' 
    },
    {
        id: 'convo2',
        applicantName: 'Bob Williams',
        applicantAvatar: 'https://picsum.photos/seed/bob/100/100',
        projectName: 'Sustainable E-commerce Marketplace',
        messages: [
            { id: 'msg3', sender: 'them', text: 'Hello! I\'m a full-stack developer with a passion for sustainability. I\'d love to contribute to your marketplace.', timestamp: 'Yesterday' },
        ],
        personId: 'bob@example.com'
    }
];

export const initialPeople: UserProfile[] = [
    {
        name: 'Elena Rodriguez',
        email: 'elena.r@example.com',
        avatarUrl: 'https://picsum.photos/seed/elena/100/100',
        startup: 'GreenStep',
        experience: '5+ years in product management at top tech companies. Led teams to launch several successful consumer-facing apps.',
        skills: 'Product Strategy, Agile Methodologies, User Research, A/B Testing',
        lookingFor: 'A technical co-founder with a passion for sustainability and experience in mobile development.',
        startupDescription: 'An app that helps users track and reduce their carbon footprint through gamified challenges and community features.',
        college: 'University of California, Berkeley',
        companies: 'Google, Asana',
        bio: 'Elena is a seasoned product manager with a passion for building products that make a positive impact. She is currently working on GreenStep, a mobile app to help individuals combat climate change. She is looking for a technical co-founder to join her mission.'
    },
    {
        name: 'Marcus Chen',
        email: 'marcus.c@example.com',
        avatarUrl: 'https://picsum.photos/seed/marcus/100/100',
        startup: 'DataScribe',
        experience: 'Ex-Google AI researcher. Specialized in Natural Language Processing and large language models.',
        skills: 'Python, TensorFlow, PyTorch, NLP, LLMs',
        lookingFor: 'A business-savvy co-founder to handle marketing, sales, and operations.',
        startupDescription: 'An AI-powered tool that automatically generates documentation for complex codebases.',
        college: 'Stanford University',
        companies: 'Google Research',
        bio: 'Marcus is an AI expert with deep experience in NLP. He is building DataScribe to solve the painful problem of outdated or non-existent documentation for software projects. He needs a partner to drive the business side of the venture.'
    },
    {
        name: 'Sophia Dubois',
        email: 'sophia.d@example.com',
        avatarUrl: 'https://picsum.photos/seed/sophia/100/100',
        startup: 'CuraConnect',
        experience: 'Registered Nurse with 8 years of clinical experience. Recently completed a coding bootcamp to transition into health-tech.',
        skills: 'Healthcare IT, Patient Care, JavaScript, React, Node.js',
        lookingFor: 'A marketing expert and a UI/UX designer to create a user-friendly platform for patients and providers.',
        startupDescription: 'A platform to streamline communication between patients and their care teams, improving post-discharge outcomes.',
        college: 'Johns Hopkins University',
        companies: 'NewYork-Presbyterian Hospital',
        bio: 'Sophia combines her deep clinical knowledge with new-found technical skills to build CuraConnect. Her goal is to improve patient-provider communication and is looking for team members to help bring her vision to life.'
    },
];
