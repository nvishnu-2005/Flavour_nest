import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import heroImage from "@/assets/hero-food.jpg";

interface HeroSectionProps {
  onSearch: (query: string) => void;
}

export function HeroSection({ onSearch }: HeroSectionProps) {
  const [query, setQuery] = useState("");

  const handleSearch = (value: string) => {
    setQuery(value);
    onSearch(value);
  };

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Fresh ingredients on a rustic table" className="h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      </div>

      <div className="relative z-10 flex flex-col items-center px-4 py-20 text-center md:py-28">
        <h1 className="font-heading text-4xl font-bold text-primary-foreground md:text-5xl lg:text-6xl">
          Discover & Share
          <br />
          <span className="text-gradient-warm">Delicious Recipes</span>
        </h1>
        <p className="mt-4 max-w-lg text-lg text-primary-foreground/80">
          Your personal cookbook — save, organize, and explore recipes from around the world.
        </p>

        <div className="relative mt-8 w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search recipes, ingredients, cuisines..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            className="h-12 rounded-full border-none bg-background/95 pl-11 text-foreground shadow-lg backdrop-blur-sm placeholder:text-muted-foreground"
          />
        </div>
      </div>
    </section>
  );
}
