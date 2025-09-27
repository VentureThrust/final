
"use client";

import { initialProjects, initialConversations, initialPeople } from "@/lib/placeholder-data";
import { createContext, useContext, useState, type ReactNode, useEffect } from "react";

export type Project = {
  id: string;
  title: string;
  company: string;
  logoUrl: string;
  description: string;
  skills: string[];
  incentives: string | string[];
  location: string;
  industry: string;
  teamSize: number;
  stage: 'Idea' | 'MVP' | 'Launched';
};

export type Application = Project & {
  status: 'Pending' | 'Viewed' | 'Accepted' | 'Rejected';
}

export type UserProfile = {
    name: string;
    email: string;
    avatarUrl: string;
    startup: string;
    experience: string;
    skills: string;
    lookingFor: string;
    startupDescription: string;
    college: string;
    companies: string;
    bio: string;
}

export type Message = {
    id: string;
    sender: 'me' | 'them';
    text: string;
    timestamp: string;
};
  
export type Conversation = {
    id: string;
    applicantName: string;
    applicantAvatar: string;
    projectName: string;
    messages: Message[];
    personId: string;
};
  

// Helper function to create a blank profile
const createInitialProfile = (): UserProfile => ({
    name: '',
    email: '',
    avatarUrl: '', 
    startup: '',
    experience: '',
    skills: '',
    lookingFor: '',
    startupDescription: '',
    college: '',
    companies: '',
    bio: '',
});


type AppContextType = {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
  setEmail: (email: string) => void;
  projects: Project[];
  addProject: (project: Project) => void;
  removeProject: (projectId: string) => void;
  myApplications: Application[];
  addApplication: (application: Application) => void;
  savedProjects: Project[];
  toggleSaveProject: (project: Project) => void;
  conversations: Conversation[];
  addMessage: (conversationId: string, messageText: string) => void;
  people: UserProfile[];
  connections: UserProfile[];
  addConnection: (person: UserProfile) => void;
  pendingConnections: UserProfile[];
  addPendingConnection: (person: UserProfile) => void;
  startOrSelectConversation: (person: UserProfile) => string;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(createInitialProfile());
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [myApplications, setMyApplications] = useState<Application[]>([]);
  const [savedProjects, setSavedProjects] = useState<Project[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [people, setPeople] = useState<UserProfile[]>(initialPeople);
  const [connections, setConnections] = useState<UserProfile[]>([]);
  const [pendingConnections, setPendingConnections] = useState<UserProfile[]>([]);


  // Initialize profile with a random avatar if one isn't set
  useEffect(() => {
    if (!profile.avatarUrl) {
      setProfile(prev => ({
        ...prev,
        avatarUrl: `https://picsum.photos/seed/${Math.random()}/100/100`
      }));
    }
  }, [profile.avatarUrl]);
  
  useEffect(() => {
    // Add the user's own profile to the list of people if it's not already there
    if (profile.name && profile.email && !people.some(p => p.email === profile.email)) {
      setPeople(prev => [profile, ...prev]);
    }
  }, [profile, people]);

  const addProject = (project: Project) => {
    setProjects(prev => [project, ...prev]);
  };
  
  const removeProject = (projectId: string) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
  };

  const addApplication = (application: Application) => {
    // Prevent duplicate applications
    if(!myApplications.some(app => app.id === application.id)) {
        setMyApplications(prev => [application, ...prev]);
    }
  };

  const toggleSaveProject = (project: Project) => {
    setSavedProjects(prev => {
        const isSaved = prev.some(p => p.id === project.id);
        if (isSaved) {
            return prev.filter(p => p.id !== project.id);
        } else {
            return [project, ...prev];
        }
    });
  };

  const setEmail = (email: string) => {
    setProfile(prev => ({ ...prev, email }));
  };

  const addMessage = (conversationId: string, messageText: string) => {
    const newMessage: Message = {
        id: new Date().toISOString(),
        sender: 'me',
        text: messageText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setConversations(prev => prev.map(convo => {
        if (convo.id === conversationId) {
            return {
                ...convo,
                messages: [...convo.messages, newMessage]
            };
        }
        return convo;
    }));
  };
  
  const addConnection = (person: UserProfile) => {
    if (!connections.some(c => c.email === person.email)) {
      setConnections(prev => [person, ...prev]);
    }
  };

  const addPendingConnection = (person: UserProfile) => {
    if (!pendingConnections.some(c => c.email === person.email) && !connections.some(c => c.email === person.email)) {
        setPendingConnections(prev => [person, ...prev]);
    }
  };

  const startOrSelectConversation = (person: UserProfile): string => {
    const existingConvo = conversations.find(c => c.personId === person.email);
    if (existingConvo) {
      return existingConvo.id;
    }
    
    const newConvo: Conversation = {
      id: `convo_${new Date().getTime()}`,
      applicantName: person.name,
      applicantAvatar: person.avatarUrl,
      projectName: `Direct Message with ${person.name}`,
      messages: [],
      personId: person.email,
    };

    setConversations(prev => [newConvo, ...prev]);
    return newConvo.id;
  };


  return (
    <AppContext.Provider
      value={{
        profile,
        setProfile,
        setEmail,
        projects,
        addProject,
        removeProject,
        myApplications,
        addApplication,
        savedProjects,
        toggleSaveProject,
        conversations,
        addMessage,
        people,
        connections,
        addConnection,
        pendingConnections,
        addPendingConnection,
        startOrSelectConversation,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
