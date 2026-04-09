import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Navbar } from "@/components/navbar";
import { useRecipes } from "@/context/recipe-context";
import { toast } from "sonner";

const AddRecipe = () => {
  const navigate = useNavigate();
  const { addRecipe } = useRecipes();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [prepTime, setPrepTime] = useState("");
  const [cookTime, setCookTime] = useState("");
  const [servings, setServings] = useState("4");
  const [ingredients, setIngredients] = useState<string[]>([""]);
  const [instructions, setInstructions] = useState<string[]>([""]);

  const addField = (setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter((prev) => [...prev, ""]);
  };

  const updateField = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    index: number,
    value: string
  ) => {
    setter((prev) => prev.map((item, i) => (i === index ? value : item)));
  };

  const removeField = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    index: number
  ) => {
    setter((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !category) {
      toast.error("Please fill in all required fields.");
      return;
    }

    addRecipe({
      title,
      description,
      image: image || "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600&h=400&fit=crop",
      category,
      prepTime: prepTime || "N/A",
      cookTime: cookTime || "N/A",
      servings: parseInt(servings) || 4,
      ingredients: ingredients.filter(Boolean),
      instructions: instructions.filter(Boolean),
    });

    toast.success("Recipe added successfully!");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto max-w-2xl px-4 py-10">
        <h1 className="font-heading text-3xl font-bold text-foreground">Add New Recipe</h1>
        <p className="mt-1 text-muted-foreground">Share your culinary creation with the world.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="title">Title *</Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Recipe name" />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="A short description" />
            </div>
            <div>
              <Label htmlFor="category">Category *</Label>
              <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. Italian, Asian" />
            </div>
            <div>
              <Label htmlFor="image">Image URL</Label>
              <Input id="image" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://..." />
            </div>
            <div>
              <Label htmlFor="prepTime">Prep Time</Label>
              <Input id="prepTime" value={prepTime} onChange={(e) => setPrepTime(e.target.value)} placeholder="e.g. 20 min" />
            </div>
            <div>
              <Label htmlFor="cookTime">Cook Time</Label>
              <Input id="cookTime" value={cookTime} onChange={(e) => setCookTime(e.target.value)} placeholder="e.g. 30 min" />
            </div>
            <div>
              <Label htmlFor="servings">Servings</Label>
              <Input id="servings" type="number" value={servings} onChange={(e) => setServings(e.target.value)} />
            </div>
          </div>

          <div>
            <Label>Ingredients</Label>
            <div className="mt-2 space-y-2">
              {ingredients.map((ing, i) => (
                <div key={i} className="flex gap-2">
                  <Input value={ing} onChange={(e) => updateField(setIngredients, i, e.target.value)} placeholder={`Ingredient ${i + 1}`} />
                  {ingredients.length > 1 && (
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeField(setIngredients, i)}>
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={() => addField(setIngredients)}>
                <Plus className="mr-1 h-4 w-4" /> Add Ingredient
              </Button>
            </div>
          </div>

          <div>
            <Label>Instructions</Label>
            <div className="mt-2 space-y-2">
              {instructions.map((step, i) => (
                <div key={i} className="flex gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <Input value={step} onChange={(e) => updateField(setInstructions, i, e.target.value)} placeholder={`Step ${i + 1}`} />
                  {instructions.length > 1 && (
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeField(setInstructions, i)}>
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={() => addField(setInstructions)}>
                <Plus className="mr-1 h-4 w-4" /> Add Step
              </Button>
            </div>
          </div>

          <div className="flex gap-3">
            <Button type="submit" variant="warm" size="lg">Save Recipe</Button>
            <Button type="button" variant="outline" size="lg" onClick={() => navigate("/")}>Cancel</Button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default AddRecipe;
