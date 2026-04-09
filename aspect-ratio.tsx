import { Link, useLocation } from "react-router-dom";
import { ChefHat, Plus, Heart, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <ChefHat className="h-8 w-8 text-primary" />
          <span className="font-heading text-2xl font-bold text-foreground">
            Flavour<span className="text-secondary">Nest</span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <Button variant={isActive("/") ? "default" : "ghost"} size="sm" asChild>
            <Link to="/">
              <Home className="mr-1 h-4 w-4" />
              Home
            </Link>
          </Button>
          <Button variant={isActive("/favorites") ? "default" : "ghost"} size="sm" asChild>
            <Link to="/favorites">
              <Heart className="mr-1 h-4 w-4" />
              Favorites
            </Link>
          </Button>
          <Button variant="hero" size="sm" asChild>
            <Link to="/add">
              <Plus className="mr-1 h-4 w-4" />
              Add Recipe
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
