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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { FormEvent } from "react";

export function CreateProfileForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    startup: "",
    experience: "",
    skills: "",
    lookingFor: "",
    startupDescription: "",
    college: "",
    companies: "",
  });
  const [generatedProfile, setGeneratedProfile] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInitialSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    startTransition(async () => {
      try {
        const result = await generateProfile(formData);
        setGeneratedProfile(result.profile);
        setStep(2);
      } catch (error) {
        console.error("Error generating profile:", error);
        toast({
          title: "Error",
          description: "Failed to generate profile. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  const handleFinalSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // In a real app, you would save the complete profile data here.
    toast({
      title: "Profile Created!",
      description: "Welcome to StartupVerse. Redirecting you to the dashboard.",
    });
    router.push("/dashboard");
  };

  if (step === 1) {
    return (
      <Card className="w-full max-w-2xl">
        <form onSubmit={handleInitialSubmit}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Create Your Profile</CardTitle>
            <CardDescription>
              Answer a few questions and our AI will help create your profile.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" placeholder="Ada Lovelace" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="startup">Startup Name</Label>
              <Input id="startup" name="startup" placeholder="AI Innovators" value={formData.startup} onChange={handleChange} required />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="startupDescription">Startup Description (1-2 sentences)</Label>
              <Input id="startupDescription" name="startupDescription" placeholder="Building the future of..." value={formData.startupDescription} onChange={handleChange} required />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="college">College / University</Label>
              <Input id="college" name="college" placeholder="University of London" value={formData.college} onChange={handleChange} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="companies">Previous Companies</Label>
              <Input id="companies" name="companies" placeholder="Google, Microsoft" value={formData.companies} onChange={handleChange} />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="experience">Previous Experience</Label>
              <Textarea id="experience" name="experience" placeholder="Describe your background and roles..." value={formData.experience} onChange={handleChange} required />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="skills">Your Top Skills (comma-separated)</Label>
              <Input id="skills" name="skills" placeholder="React, Python, UI/UX Design..." value={formData.skills} onChange={handleChange} required />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="lookingFor">What are you looking for?</Label>
              <Input id="lookingFor" name="lookingFor" placeholder="A technical co-founder, a marketing lead..." value={formData.lookingFor} onChange={handleChange} required />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Profile with AI
            </Button>
          </CardFooter>
        </form>
      </Card>
    );
  }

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
              <Input id="name-final" defaultValue={formData.name} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="startup-final">Startup</Label>
              <Input id="startup-final" defaultValue={formData.startup} />
            </div>
            <div className="grid gap-2">
                <Label htmlFor="profile-bio">AI-Generated Bio</Label>
                <Textarea id="profile-bio" rows={8} defaultValue={generatedProfile} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="skills-final">Skills</Label>
              <Input id="skills-final" defaultValue={formData.skills} />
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
