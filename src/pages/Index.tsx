import { useState } from "react";
import { FireBackground } from "@/components/FireBackground";
import { CharacterRandomizer } from "@/components/CharacterRandomizer";

const Index = () => {
  const [isRolling, setIsRolling] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <FireBackground isIntense={isRolling} />
      
      <main className="relative z-10 container mx-auto px-4 py-8 md:py-16">
        <CharacterRandomizer onRollingChange={setIsRolling} />
      </main>
    </div>
  );
};

export default Index;
