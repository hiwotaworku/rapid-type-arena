import { TypingRace } from "./components/TypingRace";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <main className="container mx-auto">
        <TypingRace />
      </main>
      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default App;