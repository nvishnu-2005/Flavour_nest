import { Navbar } from "@/components/navbar";
import { RecipeCard } from "@/components/recipe-card";
import { useRecipes } from "@/context/recipe-context";
import { Heart } from "lucide-react";

const Favorites = () => {
  const { recipes } = useRecipes();
  const favorites = recipes.filter((r) => r.isFavorite);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-10">
        <h1 className="font-heading text-3xl font-bold text-foreground">
          <Heart className="mr-2 inline h-7 w-7 fill-destructive text-destructive" />
          My Favorites
        </h1>
        <p className="mt-1 text-muted-foreground">Recipes you've saved for later.</p>

        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Heart className="h-16 w-16 text-muted-foreground/30" />
            <p className="mt-4 text-lg text-muted-foreground">No favorites yet.</p>
            <p className="text-sm text-muted-foreground">Heart a recipe to save it here!</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorites;
