"use client";

import { generateProfile } from "@/ai/flows/ai-generated-profile";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { ArrowRight, Bot, Loader2, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition, FormEvent, useRef, useEffect } from "react";
import { ScrollArea } from "../ui/scroll-area";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { useAppContext } from "@/context/app-context";
import type { UserProfile } from "@/context/app-context";


type Message = {
  sender: 'bot' | 'user';
  text: string;
};

const questions = [
  { key: "name", question: "To start, what's your full name?" },
  { key: "startup", question: "Great! What's the name of your startup?" },
  { key: "startupDescription", question: "Can you describe your startup in one or two sentences?" },
  { key: "college", question: "Which college or university did you attend? (You can skip this)" },
  { key: "companies", question: "What companies have you worked for previously? (You can skip this)" },
  { key: "experience", question: "Tell me a bit about your previous experience and roles." },
  { key: "skills", question: "What are your top skills? Please separate them with commas." },
  { key: "lookingFor", question: "Finally, what are you looking for in a co-founder or team member?" },
];

export function CreateProfileChat() {
  const router = useRouter();
  const { toast } = useToast();
  const { profile, setProfile } = useAppContext();
  const [isPending, startTransition] = useTransition();
  const [step, setStep] = useState<'chat' | 'review'>('chat');
  
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: "Hello! I'm here to help you create your StartupVerse profile. Let's get started." },
    { sender: 'bot', text: questions[0].question },
  ]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [formData, setFormData] = useState<Partial<UserProfile>>(profile || {});
  const [inputValue, setInputValue] = useState("");
  const [generatedProfileBio, setGeneratedProfileBio] = useState("");

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        // A slight delay to allow the new message to render
        setTimeout(() => {
            const viewport = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
            if(viewport) {
                viewport.scrollTop = viewport.scrollHeight;
            }
        }, 100);
    }
  }, [messages]);


  const handleChatSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!inputValue.trim() && questions[currentQuestionIndex].key !== 'college' && questions[currentQuestionIndex].key !== 'companies') {
        return;
    }


    const newMessages: Message[] = [...messages, { sender: 'user', text: inputValue || "Skipped" }];
    const currentQuestion = questions[currentQuestionIndex];
    
    const newFormData = { ...formData, [currentQuestion.key]: inputValue };
    setFormData(newFormData);
    setInputValue("");
    
    if (currentQuestionIndex < questions.length - 1) {
      newMessages.push({ sender: 'bot', text: questions[currentQuestionIndex + 1].question });
      setMessages(newMessages);
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      newMessages.push({ sender: 'bot', text: "Awesome, that's all I need. I'm now generating your profile bio..." });
      setMessages(newMessages);

      startTransition(async () => {
        try {
          const result = await generateProfile(newFormData as any);
          setGeneratedProfileBio(result.profile);
          // We keep the detailed fields in formData and add the generated bio
          setFormData(prev => ({...prev, bio: result.profile}));
          setStep('review');
        } catch (error) {
          console.error("Error generating profile:", error);
          toast({
            title: "Error",
            description: "Failed to generate profile. Please try again.",
            variant: "destructive",
          });
          setMessages(m => [...m, { sender: 'bot', text: 'Something went wrong. Please try refreshing.'}]);
        }
      });
    }
  };
  
  const handleFinalSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const finalProfileData = {
        name: (event.currentTarget.elements.namedItem('name-final') as HTMLInputElement).value,
        startup: (event.currentTarget.elements.namedItem('startup-final') as HTMLInputElement).value,
        startupDescription: formData.startupDescription || '',
        college: formData.college || '',
        companies: formData.companies || '',
        experience: formData.experience || '',
        skills: (event.currentTarget.elements.namedItem('skills-final') as HTMLInputElement).value,
        lookingFor: formData.lookingFor || '',
        bio: (event.currentTarget.elements.namedItem('profile-bio') as HTMLTextAreaElement).value,
        email: profile.email, // Preserve existing email and avatar
        avatarUrl: profile.avatarUrl,
    };
    
    setProfile(finalProfileData);

    toast({
      title: "Profile Created!",
      description: "Welcome to StartupVerse. Redirecting you to the dashboard.",
    });
    router.push("/dashboard");
  };

  if (step === 'review') {
    return (
        <Card className="w-full max-w-2xl">
          <form onSubmit={handleFinalSubmit}>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Review Your Profile</CardTitle>
              <CardDescription>
                Our AI has generated a profile for you. Feel free to edit it before saving.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="name-final">Full Name</Label>
                  <Input id="name-final" name="name-final" defaultValue={formData.name} />
                </div>
                 <div className="grid gap-2">
                  <Label htmlFor="startup-final">Startup</Label>
                  <Input id="startup-final" name="startup-final" defaultValue={formData.startup} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="profile-bio">AI-Generated Bio</Label>
                    <Textarea id="profile-bio" name="profile-bio" rows={8} defaultValue={generatedProfileBio} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="skills-final">Skills</Label>
                  <Input id="skills-final" name="skills-final" defaultValue={formData.skills} />
                </div>
            </CardContent>
            <CardFooter>
                <Button type="submit" className="w-full">
                    Save Profile and Continue
                </Button>
            </CardFooter>
          </form>
        </Card>
      );
  }

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Create Your Profile</CardTitle>
        <CardDescription>
          Answer a few questions and our AI will help create your profile.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80 w-full pr-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex items-start gap-3 ${message.sender === 'user' ? 'justify-end' : ''}`}>
                {message.sender === 'bot' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                  </div>
                )}
                <div className={`rounded-lg p-3 text-sm ${message.sender === 'bot' ? 'bg-muted' : 'bg-primary text-primary-foreground'}`}>
                  {message.text}
                </div>
                {message.sender === 'user' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <User className="h-5 w-5" />
                  </div>
                )}
              </div>
            ))}
             {isPending && currentQuestionIndex === questions.length - 1 && (
                 <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Loader2 className="h-5 w-5 animate-spin" />
                    </div>
                     <div className="rounded-lg p-3 text-sm bg-muted">
                        Generating profile...
                     </div>
                 </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter>
        <form onSubmit={handleChatSubmit} className="flex w-full items-center gap-2">
          <Input 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type your answer..."
            disabled={isPending}
          />
          <Button type="submit" size="icon" disabled={isPending}>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
