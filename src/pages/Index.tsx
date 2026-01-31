import { FireBackground } from "@/components/FireBackground";
import { CharacterRandomizer } from "@/components/CharacterRandomizer";

const Index = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <FireBackground />
      
      <main className="relative z-10 container mx-auto px-4 py-8 md:py-16">
        <CharacterRandomizer />
      </main>
    </div>
  );
};

export default Index;
