import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  CheckCircle2,
  ChevronRight,
  Rocket,
  Users,
  Lightbulb,
} from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <Rocket className="h-8 w-8 text-primary" />,
    title: 'Find Your Co-Founder',
    description:
      'Solve the critical problem of finding the right people to build your vision. Connect with skilled individuals who share your passion.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Assemble Your Dream Team',
    description:
      'Post your MVP-stage project and attract talented applicants who are eager to join a revolutionary startup.',
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: 'Accelerate Your MVP',
    description:
      "With the right person at the right time, you can ship your MVP faster, hit deadlines, and gain a first-mover advantage in the market.",
  },
];

const faqs = [
  {
    question: 'What is StartupVerse?',
    answer:
      'StartupVerse is a platform designed to connect MVP-stage startups with talented individuals looking to join innovative projects. It helps founders find co-founders and early team members, and helps applicants find exciting startup opportunities.',
  },
  {
    question: 'Who is this platform for?',
    answer:
      'It is for startup founders who have an MVP or a concrete idea and need to build a team. It is also for developers, designers, marketers, and anyone interested in joining a startup from the ground up.',
  },
  {
    question: 'How do I post a project?',
    answer:
      'After signing up, you will be guided by our AI assistant to create your profile. Once your profile is complete, you can easily host a new project, detailing your needs and what you offer in return (e.g., equity, co-founder status).',
  },
  {
    question: 'Is there a cost to use StartupVerse?',
    answer:
      'StartupVerse is currently free to use for both startups and applicants during our beta phase. We are focused on building a strong community first.',
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="#" className="mr-6 flex items-center space-x-2">
            <Rocket className="h-6 w-6" />
            <span className="font-bold font-headline">StartupVerse</span>
          </Link>
          <div className="flex flex-1 items-center justify-end space-x-4">
            <nav className="flex items-center space-x-2">
              <Link href="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-primary hover:bg-primary/90">
                  Sign Up
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="py-20 md:py-32">
          <div className="container text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Build the Future, Together.
            </h1>
            <p className="mx-auto mt-6 max-w-[700px] text-lg text-muted-foreground md:text-xl">
              StartupVerse connects innovative MVP-stage projects with the
              talent that will bring them to life. Find your co-founder, build
              your team, and launch your vision.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section id="features" className="py-16 sm:py-24">
          <div className="container">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Why StartupVerse?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                We address the most critical challenges early-stage startups
                face.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section id="how-it-works" className="py-16 sm:py-24 bg-secondary">
          <div className="container grid items-center gap-10 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                See StartupVerse in Action
              </h2>
              <p className="text-muted-foreground">
                Watch this short video to understand how our platform can help you find the right people and accelerate your startup's growth. From AI-powered profile creation to seamless application management.
              </p>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-muted shadow-lg">
              <Image
                src="https://picsum.photos/seed/startup-video/1280/720"
                alt="Product video placeholder"
                width={1280}
                height={720}
                className="h-full w-full object-cover"
                data-ai-hint="startup team"
              />
            </div>
          </div>
        </section>

        <section id="faq" className="py-16 sm:py-24">
          <div className="container max-w-3xl">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Have questions? We've got answers.
              </p>
            </div>
            <div className="mt-12">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
        
        <section className="py-16 sm:py-24 border-t">
            <div className="container text-center">
                <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Ready to build your dream?</h2>
                <p className="mt-4 text-lg text-muted-foreground">Join StartupVerse today and find the perfect match for your project.</p>
                <div className="mt-8">
                    <Link href="/signup">
                        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                            Join the Revolution
                            <ChevronRight className="ml-2 h-4 w-4"/>
                        </Button>
                    </Link>
                </div>
            </div>
        </section>

      </main>
      <footer className="border-t py-6">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rocket className="h-5 w-5" />
            <p className="text-sm font-semibold font-headline">StartupVerse</p>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} StartupVerse. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
