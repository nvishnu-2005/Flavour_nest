import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  ingredients: string[];
  instructions: string[];
  isFavorite: boolean;
  createdAt: string;
}

interface RecipeContextType {
  recipes: Recipe[];
  addRecipe: (recipe: Omit<Recipe, "id" | "isFavorite" | "createdAt">) => void;
  deleteRecipe: (id: string) => void;
  toggleFavorite: (id: string) => void;
  getRecipe: (id: string) => Recipe | undefined;
  searchRecipes: (query: string) => Recipe[];
  filterByCategory: (category: string) => Recipe[];
  categories: string[];
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

const defaultRecipes: Recipe[] = [
  // === Italian ===
  {
    id: "1",
    title: "Classic Margherita Pizza",
    description: "A timeless Italian pizza with fresh mozzarella, basil, and San Marzano tomato sauce on a perfectly crispy crust.",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&h=400&fit=crop",
    category: "Italian",
    prepTime: "30 min",
    cookTime: "15 min",
    servings: 4,
    ingredients: ["2 cups flour", "1 cup warm water", "1 tsp yeast", "1 tsp salt", "200g mozzarella", "1 cup tomato sauce", "Fresh basil leaves", "2 tbsp olive oil"],
    instructions: ["Mix flour, water, yeast, and salt. Knead for 10 minutes.", "Let dough rise for 1 hour.", "Preheat oven to 250°C (480°F).", "Roll out dough and spread tomato sauce.", "Add mozzarella slices and bake for 12-15 minutes.", "Top with fresh basil and drizzle olive oil."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "7",
    title: "Creamy Carbonara",
    description: "Authentic Roman pasta with guanciale, egg yolks, Pecorino Romano, and freshly cracked black pepper.",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&h=400&fit=crop",
    category: "Italian",
    prepTime: "10 min",
    cookTime: "20 min",
    servings: 4,
    ingredients: ["400g spaghetti", "200g guanciale or pancetta", "4 egg yolks", "1 whole egg", "100g Pecorino Romano", "Black pepper", "Salt"],
    instructions: ["Cook spaghetti in salted water until al dente.", "Crisp guanciale in a pan over medium heat.", "Whisk egg yolks, whole egg, and Pecorino together.", "Toss hot drained pasta with guanciale.", "Remove from heat and quickly stir in egg mixture.", "Season generously with black pepper and serve."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "8",
    title: "Risotto alla Milanese",
    description: "Luxurious saffron-infused risotto from Milan, creamy and golden with Parmigiano-Reggiano.",
    image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c1?w=600&h=400&fit=crop",
    category: "Italian",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: 4,
    ingredients: ["300g Arborio rice", "1L chicken broth", "1 pinch saffron threads", "1 onion diced", "100ml white wine", "60g butter", "80g Parmigiano-Reggiano", "2 tbsp olive oil"],
    instructions: ["Warm broth and steep saffron in it.", "Sauté onion in olive oil and butter until soft.", "Add rice and toast for 2 minutes.", "Pour in wine and stir until absorbed.", "Add broth one ladle at a time, stirring constantly.", "Finish with butter and Parmigiano. Rest 2 minutes before serving."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "9",
    title: "Bruschetta al Pomodoro",
    description: "Crispy toasted bread topped with fresh tomatoes, garlic, basil, and extra virgin olive oil.",
    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&h=400&fit=crop",
    category: "Italian",
    prepTime: "15 min",
    cookTime: "5 min",
    servings: 6,
    ingredients: ["1 baguette sliced", "4 ripe tomatoes diced", "2 cloves garlic", "Fresh basil", "3 tbsp extra virgin olive oil", "1 tbsp balsamic vinegar", "Salt and pepper"],
    instructions: ["Toast bread slices until golden and crispy.", "Rub each slice with a cut garlic clove.", "Mix diced tomatoes with olive oil, balsamic, salt, and basil.", "Spoon tomato mixture onto toasted bread.", "Drizzle with more olive oil and serve immediately."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },

  // === Asian ===
  {
    id: "2",
    title: "Thai Green Curry",
    description: "A fragrant and creamy Thai curry loaded with vegetables, tender chicken, and aromatic green curry paste.",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&h=400&fit=crop",
    category: "Asian",
    prepTime: "20 min",
    cookTime: "25 min",
    servings: 4,
    ingredients: ["400ml coconut milk", "3 tbsp green curry paste", "500g chicken breast", "1 zucchini", "1 red bell pepper", "Thai basil", "2 tbsp fish sauce", "1 tbsp sugar"],
    instructions: ["Heat coconut cream in a pan until it separates.", "Add green curry paste and stir for 2 minutes.", "Add sliced chicken and cook until sealed.", "Pour in remaining coconut milk.", "Add vegetables and simmer for 15 minutes.", "Season with fish sauce and sugar. Garnish with Thai basil."],
    isFavorite: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "10",
    title: "Chicken Teriyaki",
    description: "Juicy pan-glazed chicken thighs in a sweet and savory homemade teriyaki sauce, served over steamed rice.",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&h=400&fit=crop",
    category: "Asian",
    prepTime: "10 min",
    cookTime: "20 min",
    servings: 4,
    ingredients: ["600g chicken thighs boneless", "4 tbsp soy sauce", "3 tbsp mirin", "2 tbsp sake", "1 tbsp sugar", "1 tsp ginger grated", "Sesame seeds", "Steamed rice"],
    instructions: ["Score chicken thighs and season with salt.", "Pan-fry skin-side down until golden, about 5 minutes.", "Mix soy sauce, mirin, sake, sugar, and ginger.", "Flip chicken and pour sauce into the pan.", "Simmer until sauce thickens and chicken is cooked through.", "Slice, sprinkle with sesame seeds, and serve over rice."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "11",
    title: "Pad Thai",
    description: "Thailand's iconic stir-fried rice noodles with shrimp, peanuts, bean sprouts, and tangy tamarind sauce.",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&h=400&fit=crop",
    category: "Asian",
    prepTime: "20 min",
    cookTime: "10 min",
    servings: 2,
    ingredients: ["200g rice noodles", "200g shrimp peeled", "2 eggs", "3 tbsp tamarind paste", "2 tbsp fish sauce", "1 tbsp sugar", "Bean sprouts", "Crushed peanuts", "2 green onions", "Lime wedges"],
    instructions: ["Soak rice noodles in warm water for 30 minutes, then drain.", "Stir-fry shrimp until pink, push to side of wok.", "Scramble eggs in the wok.", "Add noodles and pour in tamarind, fish sauce, and sugar.", "Toss everything together over high heat.", "Top with bean sprouts, peanuts, green onions, and lime."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "12",
    title: "Miso Ramen",
    description: "Rich and warming Japanese ramen with miso broth, soft-boiled egg, chashu pork, and fresh toppings.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop",
    category: "Asian",
    prepTime: "15 min",
    cookTime: "30 min",
    servings: 2,
    ingredients: ["2 packs ramen noodles", "4 cups chicken broth", "3 tbsp white miso paste", "1 tbsp sesame oil", "2 soft-boiled eggs", "Sliced chashu pork", "Corn kernels", "Nori sheets", "Green onions"],
    instructions: ["Heat broth and whisk in miso paste (do not boil).", "Add sesame oil and keep warm.", "Cook ramen noodles according to package.", "Divide noodles into bowls and ladle broth over.", "Top with halved soft-boiled eggs, chashu, corn, nori, and green onions.", "Serve immediately while piping hot."],
    isFavorite: true,
    createdAt: new Date().toISOString(),
  },

  // === Breakfast ===
  {
    id: "3",
    title: "Avocado Toast with Poached Eggs",
    description: "The ultimate brunch dish — creamy smashed avocado on sourdough topped with perfectly poached eggs.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&h=400&fit=crop",
    category: "Breakfast",
    prepTime: "10 min",
    cookTime: "5 min",
    servings: 2,
    ingredients: ["2 slices sourdough bread", "1 ripe avocado", "2 eggs", "1 tbsp white vinegar", "Red pepper flakes", "Salt and pepper", "Lemon juice"],
    instructions: ["Toast the sourdough bread until golden.", "Mash avocado with lemon juice, salt, and pepper.", "Boil water with vinegar, create a vortex, and poach eggs for 3 minutes.", "Spread avocado on toast and top with poached eggs.", "Season with red pepper flakes."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "13",
    title: "Fluffy Buttermilk Pancakes",
    description: "Light, fluffy, golden pancakes stacked high with maple syrup, butter, and fresh berries.",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&h=400&fit=crop",
    category: "Breakfast",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 4,
    ingredients: ["2 cups flour", "2 tbsp sugar", "2 tsp baking powder", "1 tsp baking soda", "1/2 tsp salt", "2 cups buttermilk", "2 eggs", "3 tbsp melted butter", "Maple syrup", "Fresh berries"],
    instructions: ["Whisk dry ingredients together.", "In a separate bowl, mix buttermilk, eggs, and melted butter.", "Combine wet and dry — don't overmix (lumps are fine).", "Heat a griddle over medium and butter it lightly.", "Pour 1/4 cup batter per pancake, flip when bubbles form.", "Stack and serve with maple syrup and berries."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "14",
    title: "Shakshuka",
    description: "North African baked eggs in a spiced tomato and pepper sauce, perfect for scooping with crusty bread.",
    image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?w=600&h=400&fit=crop",
    category: "Breakfast",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: 4,
    ingredients: ["6 eggs", "400g canned tomatoes", "2 bell peppers diced", "1 onion diced", "3 cloves garlic", "2 tsp cumin", "1 tsp paprika", "1/2 tsp chili flakes", "Fresh cilantro", "Crusty bread"],
    instructions: ["Sauté onion and peppers in olive oil until soft.", "Add garlic, cumin, paprika, and chili; cook 1 minute.", "Pour in tomatoes and simmer for 10 minutes.", "Make wells in the sauce and crack eggs into them.", "Cover and cook until eggs are set, about 7 minutes.", "Garnish with cilantro and serve with bread."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "15",
    title: "Overnight Oats",
    description: "No-cook creamy oats with chia seeds, yogurt, and seasonal fruit — grab and go in the morning.",
    image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=600&h=400&fit=crop",
    category: "Breakfast",
    prepTime: "5 min",
    cookTime: "0 min",
    servings: 2,
    ingredients: ["1 cup rolled oats", "1 cup milk", "1/2 cup yogurt", "2 tbsp chia seeds", "1 tbsp honey", "1/2 tsp vanilla extract", "Fresh fruit for topping", "Nuts and seeds"],
    instructions: ["Combine oats, milk, yogurt, chia seeds, honey, and vanilla.", "Stir well and divide into two jars.", "Refrigerate overnight (at least 6 hours).", "In the morning, top with fresh fruit and nuts.", "Enjoy cold or microwave for 2 minutes if you prefer warm."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },

  // === Desserts ===
  {
    id: "4",
    title: "Chocolate Lava Cake",
    description: "Rich, indulgent chocolate cakes with a molten center that flows out when you cut into them.",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&h=400&fit=crop",
    category: "Desserts",
    prepTime: "15 min",
    cookTime: "12 min",
    servings: 4,
    ingredients: ["200g dark chocolate", "100g butter", "3 eggs", "100g sugar", "50g flour", "Cocoa powder", "Pinch of salt"],
    instructions: ["Preheat oven to 200°C (400°F).", "Melt chocolate and butter together.", "Whisk eggs and sugar until fluffy.", "Fold chocolate mixture into eggs, then add flour and salt.", "Grease ramekins and dust with cocoa powder.", "Pour batter and bake for 10-12 minutes.", "Invert onto plates and serve immediately."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "16",
    title: "Classic Tiramisu",
    description: "Layers of espresso-soaked ladyfingers and mascarpone cream dusted with cocoa — an Italian masterpiece.",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=400&fit=crop",
    category: "Desserts",
    prepTime: "30 min",
    cookTime: "0 min",
    servings: 8,
    ingredients: ["500g mascarpone", "4 egg yolks", "100g sugar", "300ml strong espresso cooled", "2 tbsp Marsala wine", "200g ladyfinger biscuits", "Cocoa powder", "Dark chocolate shavings"],
    instructions: ["Whisk egg yolks and sugar until pale and thick.", "Fold in mascarpone until smooth.", "Mix espresso with Marsala wine.", "Quickly dip ladyfingers in espresso (don't soak).", "Layer ladyfingers then mascarpone cream in a dish.", "Repeat layers, dust with cocoa, and refrigerate 6 hours."],
    isFavorite: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "17",
    title: "Crème Brûlée",
    description: "Silky vanilla custard with a perfectly caramelized sugar crust that shatters with each spoonful.",
    image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=600&h=400&fit=crop",
    category: "Desserts",
    prepTime: "15 min",
    cookTime: "45 min",
    servings: 4,
    ingredients: ["500ml heavy cream", "5 egg yolks", "100g sugar plus extra for topping", "1 vanilla bean or 2 tsp vanilla extract", "Pinch of salt"],
    instructions: ["Heat cream with vanilla until just simmering.", "Whisk egg yolks and sugar until pale.", "Slowly pour hot cream into yolks while whisking.", "Strain into ramekins.", "Bake in a water bath at 150°C (300°F) for 40-45 minutes.", "Chill for 4 hours, then sprinkle sugar and torch until golden."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "18",
    title: "Mango Sticky Rice",
    description: "Sweet coconut sticky rice paired with ripe mango slices — a beloved Thai dessert.",
    image: "https://images.unsplash.com/photo-1621293954908-907159247fc8?w=600&h=400&fit=crop",
    category: "Desserts",
    prepTime: "15 min",
    cookTime: "30 min",
    servings: 4,
    ingredients: ["2 cups glutinous rice", "400ml coconut milk", "100g sugar", "1/2 tsp salt", "2 ripe mangoes", "Toasted sesame seeds"],
    instructions: ["Soak sticky rice in water for at least 4 hours.", "Steam rice for 25-30 minutes until tender.", "Heat coconut milk with sugar and salt until dissolved.", "Pour half the coconut sauce over hot rice and stir.", "Let rice absorb the sauce for 10 minutes.", "Serve with sliced mango and remaining coconut sauce."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },

  // === Salads ===
  {
    id: "5",
    title: "Mediterranean Quinoa Salad",
    description: "A vibrant, healthy salad with quinoa, cucumbers, tomatoes, olives, and a zesty lemon dressing.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
    category: "Salads",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: 4,
    ingredients: ["1 cup quinoa", "1 cucumber diced", "1 cup cherry tomatoes", "1/2 cup kalamata olives", "100g feta cheese", "Red onion", "3 tbsp olive oil", "Juice of 1 lemon", "Fresh parsley"],
    instructions: ["Cook quinoa according to package directions. Let cool.", "Dice cucumber, halve tomatoes, slice olives and red onion.", "Combine quinoa with all vegetables.", "Whisk olive oil, lemon juice, salt, and pepper.", "Pour dressing over salad and toss.", "Crumble feta on top and garnish with parsley."],
    isFavorite: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "19",
    title: "Caesar Salad",
    description: "Crisp romaine lettuce with creamy Caesar dressing, crunchy croutons, and shaved Parmesan.",
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600&h=400&fit=crop",
    category: "Salads",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 4,
    ingredients: ["2 heads romaine lettuce", "1/2 cup Parmesan shaved", "2 cups croutons", "1 egg yolk", "2 anchovy fillets", "1 clove garlic", "2 tbsp lemon juice", "1 tsp Dijon mustard", "1/3 cup olive oil"],
    instructions: ["Blend egg yolk, anchovies, garlic, lemon juice, and mustard.", "Slowly drizzle in olive oil while blending to emulsify.", "Chop romaine and place in a large bowl.", "Toss with dressing until well coated.", "Top with croutons and shaved Parmesan.", "Serve immediately."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "20",
    title: "Thai Mango Salad",
    description: "Refreshing green mango salad with shrimp, peanuts, herbs, and a spicy lime dressing.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=400&fit=crop",
    category: "Salads",
    prepTime: "20 min",
    cookTime: "5 min",
    servings: 4,
    ingredients: ["2 green mangoes julienned", "200g cooked shrimp", "1/4 cup roasted peanuts", "Fresh mint and cilantro", "1 red chili sliced", "3 tbsp lime juice", "2 tbsp fish sauce", "1 tbsp sugar", "1 shallot sliced"],
    instructions: ["Julienne green mangoes into thin strips.", "Toss with cooked shrimp and sliced shallot.", "Whisk lime juice, fish sauce, and sugar for dressing.", "Pour dressing over salad and toss.", "Top with peanuts, herbs, and sliced chili.", "Serve chilled as a starter or light meal."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },

  // === Indian ===
  {
    id: "6",
    title: "Butter Chicken",
    description: "Creamy, mildly spiced Indian curry with tender chicken in a rich tomato-butter sauce.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&h=400&fit=crop",
    category: "Indian",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: 4,
    ingredients: ["500g chicken thighs", "1 cup yogurt", "2 tbsp garam masala", "400g canned tomatoes", "100ml cream", "50g butter", "1 onion", "3 cloves garlic", "1 inch ginger", "Fresh cilantro"],
    instructions: ["Marinate chicken in yogurt and spices for 30 minutes.", "Sauté onion, garlic, and ginger in butter.", "Add tomatoes and simmer for 15 minutes.", "Blend sauce until smooth.", "Add chicken and cook for 15 minutes.", "Stir in cream and garnish with cilantro."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "21",
    title: "Palak Paneer",
    description: "Creamy spinach curry with soft paneer cubes, seasoned with garlic, ginger, and warming spices.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&h=400&fit=crop",
    category: "Indian",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: 4,
    ingredients: ["300g paneer cubed", "500g fresh spinach", "1 onion", "3 cloves garlic", "1 inch ginger", "2 green chilies", "1 tsp cumin", "1 tsp garam masala", "3 tbsp cream", "2 tbsp butter"],
    instructions: ["Blanch spinach in boiling water for 2 minutes, then ice bath.", "Blend spinach into a smooth puree.", "Sauté onion, garlic, ginger, and chilies in butter.", "Add cumin and garam masala, cook 1 minute.", "Stir in spinach puree and simmer 10 minutes.", "Add paneer cubes and cream, cook 5 more minutes."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "22",
    title: "Chicken Biryani",
    description: "Aromatic layered rice dish with spiced chicken, saffron, fried onions, and fresh herbs.",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&h=400&fit=crop",
    category: "Indian",
    prepTime: "30 min",
    cookTime: "45 min",
    servings: 6,
    ingredients: ["500g chicken pieces", "2 cups basmati rice", "2 onions thinly sliced", "1 cup yogurt", "1 pinch saffron in warm milk", "Whole spices (cardamom, cloves, cinnamon)", "2 tsp biryani masala", "Fresh mint and cilantro", "3 tbsp ghee"],
    instructions: ["Marinate chicken in yogurt and biryani masala for 1 hour.", "Par-cook basmati rice with whole spices until 70% done.", "Fry onions until deep golden brown.", "Layer: chicken, then rice, then fried onions, saffron milk, and herbs.", "Seal pot tightly and cook on low heat for 25 minutes.", "Gently mix layers and serve with raita."],
    isFavorite: true,
    createdAt: new Date().toISOString(),
  },

  // === Mexican ===
  {
    id: "23",
    title: "Chicken Tacos al Pastor",
    description: "Smoky, spiced chicken tacos with pineapple salsa, fresh cilantro, and tangy lime crema.",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop",
    category: "Mexican",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: 4,
    ingredients: ["500g chicken thighs", "2 tbsp achiote paste", "1 cup pineapple diced", "Corn tortillas", "1/2 cup cilantro", "1 white onion diced", "2 limes", "1/2 cup sour cream", "1 tsp chipotle powder"],
    instructions: ["Marinate chicken with achiote paste and lime juice.", "Grill or pan-sear chicken until charred and cooked through.", "Grill pineapple slices until caramelized.", "Dice chicken and pineapple.", "Warm tortillas and fill with chicken, pineapple, onion, and cilantro.", "Drizzle with lime crema (sour cream + lime + chipotle)."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "24",
    title: "Guacamole",
    description: "Classic chunky guacamole with ripe avocados, lime, cilantro, jalapeño, and tomatoes.",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&h=400&fit=crop",
    category: "Mexican",
    prepTime: "10 min",
    cookTime: "0 min",
    servings: 6,
    ingredients: ["3 ripe avocados", "1 lime juiced", "1/2 red onion minced", "1 jalapeño seeded and diced", "1 tomato diced", "1/4 cup cilantro chopped", "Salt to taste", "Tortilla chips"],
    instructions: ["Halve avocados and scoop into a bowl.", "Mash to desired consistency (chunky is best).", "Stir in lime juice, onion, jalapeño, and tomato.", "Fold in cilantro and season with salt.", "Serve immediately with tortilla chips."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "25",
    title: "Enchiladas Rojas",
    description: "Corn tortillas rolled around chicken and cheese, smothered in rich red chile sauce and baked.",
    image: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=600&h=400&fit=crop",
    category: "Mexican",
    prepTime: "25 min",
    cookTime: "25 min",
    servings: 4,
    ingredients: ["8 corn tortillas", "3 cups shredded chicken", "2 cups red enchilada sauce", "1.5 cups shredded cheese", "1/2 cup sour cream", "1 onion diced", "Fresh cilantro", "Sliced jalapeños"],
    instructions: ["Preheat oven to 190°C (375°F).", "Pour a thin layer of sauce in a baking dish.", "Fill tortillas with chicken, cheese, and onion; roll up.", "Place seam-side down in the dish.", "Cover with remaining sauce and cheese.", "Bake 20-25 minutes. Top with sour cream, cilantro, and jalapeños."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },

  // === Mediterranean ===
  {
    id: "26",
    title: "Greek Moussaka",
    description: "Layers of eggplant, spiced lamb, and creamy béchamel baked to golden perfection.",
    image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&h=400&fit=crop",
    category: "Mediterranean",
    prepTime: "30 min",
    cookTime: "50 min",
    servings: 6,
    ingredients: ["3 eggplants sliced", "500g ground lamb", "1 onion diced", "400g canned tomatoes", "1 tsp cinnamon", "2 cups béchamel sauce", "100g Parmesan", "Olive oil", "Salt and pepper"],
    instructions: ["Salt eggplant slices and let sit 20 minutes, then pat dry.", "Brush with oil and grill or bake until soft.", "Brown lamb with onion, add tomatoes and cinnamon; simmer 15 min.", "Layer eggplant, then meat sauce in a baking dish.", "Top with béchamel and Parmesan.", "Bake at 180°C (350°F) for 40-50 minutes until golden."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "27",
    title: "Falafel Wrap",
    description: "Crispy herbed chickpea falafel in warm pita with tahini, pickled turnips, and fresh veggies.",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&h=400&fit=crop",
    category: "Mediterranean",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: 4,
    ingredients: ["400g dried chickpeas soaked overnight", "1 onion", "4 cloves garlic", "1 cup parsley and cilantro", "2 tsp cumin", "1 tsp baking powder", "Pita bread", "Tahini sauce", "Tomatoes, cucumbers, pickled turnips"],
    instructions: ["Blend soaked chickpeas with onion, garlic, herbs, and cumin.", "Add baking powder and form into small patties.", "Deep fry at 180°C (350°F) until deep golden, about 4 minutes.", "Warm pita bread.", "Fill with falafel, vegetables, and pickled turnips.", "Drizzle generously with tahini sauce."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "28",
    title: "Hummus from Scratch",
    description: "Ultra-smooth and creamy hummus with tahini, lemon, and garlic — better than store-bought.",
    image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=600&h=400&fit=crop",
    category: "Mediterranean",
    prepTime: "10 min",
    cookTime: "0 min",
    servings: 6,
    ingredients: ["400g canned chickpeas drained", "1/4 cup tahini", "3 tbsp lemon juice", "1 clove garlic", "2 tbsp olive oil", "1/2 tsp cumin", "Ice water", "Paprika for garnish"],
    instructions: ["Blend tahini and lemon juice for 1 minute until fluffy.", "Add garlic, olive oil, cumin, and salt; blend.", "Add chickpeas and blend, drizzling in ice water for smoothness.", "Process for 3-4 minutes until ultra-smooth.", "Serve with a drizzle of olive oil and paprika."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },

  // === Comfort Food ===
  {
    id: "29",
    title: "Mac and Cheese",
    description: "Ultra-creamy baked mac and cheese with a crispy breadcrumb topping and three-cheese blend.",
    image: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=600&h=400&fit=crop",
    category: "Comfort Food",
    prepTime: "15 min",
    cookTime: "30 min",
    servings: 6,
    ingredients: ["500g elbow macaroni", "3 cups sharp cheddar", "1 cup Gruyère", "1/2 cup Parmesan", "3 tbsp butter", "3 tbsp flour", "3 cups whole milk", "1 cup breadcrumbs", "1 tsp mustard powder"],
    instructions: ["Cook macaroni until al dente.", "Make a roux with butter and flour, then whisk in milk.", "Stir in cheeses and mustard until smooth.", "Fold in cooked pasta.", "Pour into a baking dish, top with breadcrumbs and butter.", "Bake at 190°C (375°F) for 25-30 minutes until bubbly and golden."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "30",
    title: "Beef Stew",
    description: "Hearty slow-cooked beef stew with root vegetables, red wine, and fresh herbs.",
    image: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=600&h=400&fit=crop",
    category: "Comfort Food",
    prepTime: "20 min",
    cookTime: "120 min",
    servings: 6,
    ingredients: ["800g beef chuck cubed", "3 carrots", "3 potatoes", "2 celery stalks", "1 onion", "2 cups red wine", "2 cups beef broth", "3 tbsp tomato paste", "2 bay leaves", "Fresh thyme"],
    instructions: ["Season and sear beef in batches until deeply browned.", "Sauté onion, carrots, celery, and garlic.", "Add tomato paste and cook 2 minutes.", "Deglaze with red wine and let reduce by half.", "Add broth, potatoes, bay leaves, and thyme.", "Cover and simmer on low for 2 hours until beef is fork-tender."],
    isFavorite: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "31",
    title: "Chicken Pot Pie",
    description: "Flaky golden pastry filled with creamy chicken, peas, carrots, and herbs.",
    image: "https://images.unsplash.com/photo-1585325701165-351af55e1021?w=600&h=400&fit=crop",
    category: "Comfort Food",
    prepTime: "25 min",
    cookTime: "35 min",
    servings: 6,
    ingredients: ["3 cups cooked chicken diced", "1 cup frozen peas", "2 carrots diced", "1 onion diced", "3 tbsp butter", "3 tbsp flour", "1.5 cups chicken broth", "1/2 cup cream", "2 sheets puff pastry", "1 egg beaten"],
    instructions: ["Sauté onion and carrots in butter.", "Stir in flour, then whisk in broth and cream.", "Add chicken and peas; season with salt, pepper, and thyme.", "Pour filling into a baking dish.", "Top with puff pastry, brush with egg wash.", "Bake at 200°C (400°F) for 30-35 minutes until golden."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },

  // === Seafood ===
  {
    id: "32",
    title: "Garlic Butter Shrimp",
    description: "Succulent shrimp sautéed in garlic butter with white wine, lemon, and parsley — ready in 10 minutes.",
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600&h=400&fit=crop",
    category: "Seafood",
    prepTime: "5 min",
    cookTime: "8 min",
    servings: 4,
    ingredients: ["500g large shrimp peeled", "4 tbsp butter", "4 cloves garlic minced", "1/4 cup white wine", "Juice of 1 lemon", "Red pepper flakes", "Fresh parsley", "Crusty bread"],
    instructions: ["Melt butter in a large skillet over medium-high heat.", "Add garlic and red pepper flakes; cook 30 seconds.", "Add shrimp in a single layer and cook 2 minutes per side.", "Pour in white wine and lemon juice.", "Toss until shrimp are pink and sauce is glossy.", "Garnish with parsley and serve with crusty bread."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "33",
    title: "Pan-Seared Salmon",
    description: "Crispy-skinned salmon fillets with a honey-soy glaze, served with steamed vegetables.",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=400&fit=crop",
    category: "Seafood",
    prepTime: "10 min",
    cookTime: "12 min",
    servings: 2,
    ingredients: ["2 salmon fillets skin-on", "2 tbsp soy sauce", "1 tbsp honey", "1 tbsp rice vinegar", "1 clove garlic minced", "1 tsp sesame oil", "Sesame seeds", "Steamed broccoli"],
    instructions: ["Pat salmon dry and season with salt.", "Heat oil in a skillet over high heat.", "Place salmon skin-side down and press gently; cook 4 minutes.", "Flip and cook 3 more minutes.", "Mix soy sauce, honey, vinegar, garlic, and sesame oil.", "Pour glaze over salmon, cook 1 minute, and garnish with sesame seeds."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "34",
    title: "Fish Tacos",
    description: "Beer-battered crispy fish tacos with chipotle slaw, avocado crema, and pickled onions.",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&h=400&fit=crop",
    category: "Seafood",
    prepTime: "20 min",
    cookTime: "10 min",
    servings: 4,
    ingredients: ["500g white fish fillets", "1 cup flour", "1 cup beer", "1 tsp paprika", "Corn tortillas", "2 cups cabbage shredded", "1 avocado", "1/2 cup sour cream", "1 lime", "Pickled red onions"],
    instructions: ["Mix flour, beer, paprika, and salt into a batter.", "Cut fish into strips and coat in batter.", "Deep fry at 190°C (375°F) until golden and crispy.", "Blend avocado, sour cream, and lime for crema.", "Toss cabbage with lime juice and a pinch of salt.", "Assemble tacos with fish, slaw, crema, and pickled onions."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },

  // === Vegan ===
  {
    id: "35",
    title: "Vegan Buddha Bowl",
    description: "A nourishing bowl of roasted sweet potato, chickpeas, avocado, greens, and tahini dressing.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
    category: "Vegan",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: 2,
    ingredients: ["1 sweet potato cubed", "1 can chickpeas drained", "2 cups mixed greens", "1 avocado", "1/4 cup quinoa cooked", "2 tbsp tahini", "1 tbsp lemon juice", "1 tsp maple syrup", "Pumpkin seeds"],
    instructions: ["Roast sweet potato and chickpeas with olive oil and spices at 200°C.", "Cook quinoa and let cool slightly.", "Make dressing: whisk tahini, lemon juice, maple syrup, and water.", "Arrange greens, quinoa, sweet potato, chickpeas in bowls.", "Top with sliced avocado and pumpkin seeds.", "Drizzle with tahini dressing."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "36",
    title: "Mushroom Risotto",
    description: "Rich and earthy vegan mushroom risotto made creamy with nutritional yeast and white wine.",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&h=400&fit=crop",
    category: "Vegan",
    prepTime: "10 min",
    cookTime: "30 min",
    servings: 4,
    ingredients: ["300g Arborio rice", "400g mixed mushrooms sliced", "1L vegetable broth", "100ml white wine", "1 onion diced", "3 cloves garlic", "3 tbsp nutritional yeast", "2 tbsp olive oil", "Fresh thyme"],
    instructions: ["Sauté mushrooms in olive oil until golden; set aside.", "Cook onion and garlic until soft.", "Add rice and toast for 2 minutes.", "Pour in wine and stir until absorbed.", "Add warm broth one ladle at a time, stirring often.", "Fold in mushrooms and nutritional yeast. Season and serve."],
    isFavorite: false,
    createdAt: new Date().toISOString(),
  },
];

const RECIPES_VERSION = "v2";

export function RecipeProvider({ children }: { children: ReactNode }) {
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const storedVersion = localStorage.getItem("flavournest-recipes-version");
    if (storedVersion === RECIPES_VERSION) {
      const stored = localStorage.getItem("flavournest-recipes");
      return stored ? JSON.parse(stored) : defaultRecipes;
    }
    localStorage.setItem("flavournest-recipes-version", RECIPES_VERSION);
    return defaultRecipes;
  });

  useEffect(() => {
    localStorage.setItem("flavournest-recipes", JSON.stringify(recipes));
  }, [recipes]);

  const addRecipe = (recipe: Omit<Recipe, "id" | "isFavorite" | "createdAt">) => {
    const newRecipe: Recipe = {
      ...recipe,
      id: Date.now().toString(),
      isFavorite: false,
      createdAt: new Date().toISOString(),
    };
    setRecipes((prev) => [newRecipe, ...prev]);
  };

  const deleteRecipe = (id: string) => {
    setRecipes((prev) => prev.filter((r) => r.id !== id));
  };

  const toggleFavorite = (id: string) => {
    setRecipes((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isFavorite: !r.isFavorite } : r))
    );
  };

  const getRecipe = (id: string) => recipes.find((r) => r.id === id);

  const searchRecipes = (query: string) => {
    const q = query.toLowerCase();
    return recipes.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.ingredients.some((i) => i.toLowerCase().includes(q))
    );
  };

  const filterByCategory = (category: string) => {
    if (category === "All") return recipes;
    if (category === "Favorites") return recipes.filter((r) => r.isFavorite);
    return recipes.filter((r) => r.category === category);
  };

  const categories = ["All", "Favorites", ...Array.from(new Set(recipes.map((r) => r.category)))];

  return (
    <RecipeContext.Provider
      value={{ recipes, addRecipe, deleteRecipe, toggleFavorite, getRecipe, searchRecipes, filterByCategory, categories }}
    >
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipes() {
  const context = useContext(RecipeContext);
  if (!context) throw new Error("useRecipes must be used within RecipeProvider");
  return context;
}
