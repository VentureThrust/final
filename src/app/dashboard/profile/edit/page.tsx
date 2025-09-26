
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useAppContext } from '@/context/app-context';
import { PageHeader } from '@/components/dashboard/page-header';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Upload, Wand2 } from 'lucide-react';
import type { UserProfile } from '@/context/app-context';
import type { ChangeEvent } from 'react';
import { useRef } from 'react';

const profileFormSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  startup: z.string().min(2, {
    message: 'Startup name must be at least 2 characters.',
  }),
  startupDescription: z.string().min(10, {
    message: 'Description must be at least 10 characters.',
  }),
  experience: z.string().min(10, {
    message: 'Experience must be at least 10 characters.',
  }),
  skills: z.string().min(2, {
    message: 'Please list at least one skill.',
  }),
  lookingFor: z.string().min(10, {
    message: 'This field must be at least 10 characters.',
  }),
  college: z.string().optional(),
  companies: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

export default function EditProfilePage() {
  const { profile, setProfile } = useAppContext();
  const router = useRouter();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: profile.name || '',
      startup: profile.startup || '',
      startupDescription: profile.startupDescription || '',
      experience: profile.experience || '',
      skills: profile.skills || '',
      lookingFor: profile.lookingFor || '',
      college: profile.college || '',
      companies: profile.companies || '',
    },
    mode: 'onChange',
  });

  function onSubmit(data: ProfileFormValues) {
    const updatedProfile: UserProfile = {
        ...profile, // Preserve email, avatarUrl, bio
        ...data,
        college: data.college || '',
        companies: data.companies || '',
    };
    setProfile(updatedProfile);
    toast({
      title: 'Profile Updated',
      description: 'Your changes have been saved successfully.',
    });
    router.push('/dashboard/profile');
  }

  const handleGenerateAvatar = () => {
    const newAvatarUrl = `https://picsum.photos/seed/${Math.random()}/100/100`;
    setProfile({ ...profile, avatarUrl: newAvatarUrl });
     toast({
      title: 'Avatar Updated!',
      description: 'A new avatar has been generated for you.',
    });
  }
  
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({ ...profile, avatarUrl: reader.result as string });
        toast({
            title: 'Avatar Updated!',
            description: 'Your new avatar has been uploaded.',
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <PageHeader
        title="Edit Profile"
        description="Update your personal and professional information."
      />
      <div className="flex items-center gap-4">
        <Avatar className="h-20 w-20">
            <AvatarImage src={profile.avatarUrl} alt={profile.name}/>
            <AvatarFallback>{profile.name?.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={handleGenerateAvatar}>
                <Wand2 className="mr-2 h-4 w-4"/>
                Generate New Avatar
            </Button>
            <Button variant="outline" onClick={handleUploadClick}>
                <Upload className="mr-2 h-4 w-4"/>
                Upload Image
            </Button>
            <Input 
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/png, image/jpeg, image/gif"
            />
        </div>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="Your full name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="startup"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Startup Name</FormLabel>
                <FormControl>
                  <Input placeholder="Your startup's name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="startupDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Startup Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe your startup in a few sentences."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="experience"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Experience</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us about your professional experience."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="skills"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Skills</FormLabel>
                <FormControl>
                  <Input
                    placeholder="React, Node.js, Marketing..."
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Enter your top skills, separated by commas.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="lookingFor"
            render={({ field }) => (
              <FormItem>
                <FormLabel>What are you looking for?</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe the ideal co-founder or team member."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="college"
            render={({ field }) => (
              <FormItem>
                <FormLabel>College (Optional)</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., Stanford University"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="companies"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Previous Companies (Optional)</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., Google, Facebook"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Save Changes</Button>
        </form>
      </Form>
    </div>
  );
}
