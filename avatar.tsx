import { Link } from "react-router-dom";
import { Clock, Users, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useRecipes, type Recipe } from "@/context/recipe-context";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const { toggleFavorite } = useRecipes();

  return (
    <div className="recipe-card group relative overflow-hidden rounded-xl border bg-card">
      <Link to={`/recipe/${recipe.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
          <Badge className="absolute left-3 top-3 bg-primary text-primary-foreground">
            {recipe.category}
          </Badge>
        </div>
      </Link>

      <button
        onClick={() => toggleFavorite(recipe.id)}
        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
      >
        <Heart
          className={`h-5 w-5 transition-colors ${
            recipe.isFavorite ? "fill-destructive text-destructive" : "text-muted-foreground"
          }`}
        />
      </button>

      <Link to={`/recipe/${recipe.id}`} className="block p-4">
        <h3 className="font-heading text-lg font-semibold text-card-foreground line-clamp-1">
          {recipe.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{recipe.description}</p>
        <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {recipe.prepTime}
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {recipe.servings} servings
          </span>
        </div>
      </Link>
    </div>
  );
}
