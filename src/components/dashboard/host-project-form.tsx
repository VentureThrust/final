"use client";

import { suggestProjectDetails } from "@/ai/flows/ai-suggested-project-details";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAppContext } from "@/context/app-context";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Wand2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  projectIdea: z.string().optional(),
  description: z.string().min(20, "Description must be at least 20 characters."),
  skills: z.string().min(1, "Please list at least one skill."),
  incentives: z.enum(["equity", "co-founder", "stipend", "partnership"], {
    required_error: "You need to select an incentive type.",
  }),
  teamSize: z.coerce.number().min(1, "Team size must be at least 1."),
  stage: z.enum(['Idea', 'MVP', 'Launched'], {
    required_error: "You need to select a project stage."
  }),
});

export function HostProjectForm() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const { addProject, profile } = useAppContext();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      projectIdea: "",
      description: "",
      skills: "",
      teamSize: 1,
    },
  });

  const handleGenerateDescription = () => {
    const projectIdea = form.getValues("projectIdea");
    if (!projectIdea || projectIdea.length < 10) {
      toast({
        title: "Idea too short",
        description: "Please provide a more detailed project idea (at least 10 characters).",
        variant: "destructive",
      });
      return;
    }

    startTransition(async () => {
      try {
        const result = await suggestProjectDetails({ projectDescription: projectIdea });
        form.setValue("description", result.suggestedProjectDetails);
        toast({
            title: "Description Generated!",
            description: "AI has populated the project description for you."
        })
      } catch (error) {
        console.error("Error generating description:", error);
        toast({
          title: "Error",
          description: "Failed to generate description. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newProject = {
        id: new Date().getTime().toString(), // simple unique id
        title: values.title,
        company: profile.startup || 'My Startup',
        logoUrl: 'https://picsum.photos/seed/new-project/100/100', // placeholder logo
        description: values.description,
        skills: values.skills.split(',').map(s => s.trim()),
        incentives: values.incentives,
        location: 'Remote', // default location
        industry: 'Tech', // default industry
        teamSize: values.teamSize,
        stage: values.stage,
    };
    addProject(newProject);
    toast({
      title: "Project Hosted!",
      description: "Your project is now live on StartupVerse.",
    });
    form.reset();
    router.push('/dashboard');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., AI-Powered Personal Finance Advisor" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="projectIdea"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Brief Project Idea (for AI)</FormLabel>
              <div className="flex gap-2">
                <FormControl>
                  <Input placeholder="A mobile app to democratize wealth management..." {...field} />
                </FormControl>
                <Button type="button" variant="outline" onClick={handleGenerateDescription} disabled={isPending}>
                  {isPending ? <Loader2 className="h-4 w-4 animate-spin"/> : <Wand2 className="h-4 w-4" />}
                  <span className="ml-2 hidden sm:inline">Generate</span>
                </Button>
              </div>
              <FormDescription>
                Describe your project in a sentence, and we'll generate a detailed description for you.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell applicants about your project, your vision, and what you're looking for..."
                  rows={8}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="teamSize"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Team Size</FormLabel>
                  <FormControl>
                    <Input type="number" min="1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="stage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Stage</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select the current stage" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Idea">Idea</SelectItem>
                      <SelectItem value="MVP">MVP/Prototype</SelectItem>
                      <SelectItem value="Launched">Launched</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>

        <FormField
          control={form.control}
          name="skills"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Required Skills</FormLabel>
              <FormControl>
                <Input placeholder="e.g., React, Python, Machine Learning" {...field} />
              </FormControl>
              <FormDescription>
                Enter skills separated by commas.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="incentives"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>What are you offering?</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex flex-col space-y-1"
                >
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="equity" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      Equity
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="co-founder" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      Co-founder Status
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="stipend" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      Stipend / Paid Role
                    </FormLabel>
                  </FormItem>
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <RadioGroupItem value="partnership" />
                    </FormControl>
                    <FormLabel className="font-normal">
                      Partnership
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Host Project</Button>
      </form>
    </Form>
  );
}
