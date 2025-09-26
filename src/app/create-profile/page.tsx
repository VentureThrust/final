import { CreateProfileChat } from "@/components/profile/create-profile-chat";
import { AppProvider } from "@/context/app-context";
import { Rocket } from "lucide-react";
import Link from "next/link";

export default function CreateProfilePage() {
  return (
    <AppProvider>
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="absolute left-8 top-8">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold font-headline">
            <Rocket className="h-6 w-6" />
            <span>StartupVerse</span>
          </Link>
        </div>
        <CreateProfileChat />
      </div>
    </AppProvider>
  );
}
