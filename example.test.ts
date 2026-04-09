@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');

@layer base {
  :root {
    --background: 48 100% 96%;
    --foreground: 30 10% 15%;

    --card: 40 60% 97%;
    --card-foreground: 30 10% 15%;

    --popover: 48 100% 96%;
    --popover-foreground: 30 10% 15%;

    --primary: 120 76% 34%;
    --primary-foreground: 0 0% 100%;

    --secondary: 33 100% 50%;
    --secondary-foreground: 0 0% 100%;

    --muted: 40 30% 92%;
    --muted-foreground: 30 10% 40%;

    --accent: 33 100% 50%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 100%;

    --border: 40 30% 85%;
    --input: 40 30% 85%;
    --ring: 120 76% 34%;

    --radius: 0.75rem;

    --sidebar-background: 120 30% 95%;
    --sidebar-foreground: 30 10% 15%;
    --sidebar-primary: 120 76% 34%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 40 30% 92%;
    --sidebar-accent-foreground: 30 10% 15%;
    --sidebar-border: 40 30% 85%;
    --sidebar-ring: 120 76% 34%;

    --font-heading: 'Playfair Display', serif;
    --font-body: 'Inter', sans-serif;

    --gradient-hero: linear-gradient(135deg, hsl(120 76% 34% / 0.9), hsl(120 50% 25% / 0.95));
    --gradient-warm: linear-gradient(135deg, hsl(33 100% 50%), hsl(20 100% 55%));
    --shadow-card: 0 4px 20px -4px hsl(30 10% 15% / 0.08);
    --shadow-card-hover: 0 8px 30px -4px hsl(30 10% 15% / 0.15);
  }

  .dark {
    --background: 30 10% 8%;
    --foreground: 40 30% 92%;
    --card: 30 10% 12%;
    --card-foreground: 40 30% 92%;
    --popover: 30 10% 12%;
    --popover-foreground: 40 30% 92%;
    --primary: 120 60% 45%;
    --primary-foreground: 0 0% 100%;
    --secondary: 33 100% 50%;
    --secondary-foreground: 0 0% 100%;
    --muted: 30 10% 18%;
    --muted-foreground: 40 20% 60%;
    --accent: 33 80% 45%;
    --accent-foreground: 0 0% 100%;
    --destructive: 0 62% 30%;
    --destructive-foreground: 0 0% 100%;
    --border: 30 10% 22%;
    --input: 30 10% 22%;
    --ring: 120 60% 45%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
    font-family: var(--font-body);
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-heading);
  }
}

@layer utilities {
  .text-gradient-warm {
    background: var(--gradient-warm);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

@layer components {
  .recipe-card {
    box-shadow: var(--shadow-card);
    transition: all 0.3s ease;
  }
  .recipe-card:hover {
    box-shadow: var(--shadow-card-hover);
    transform: translateY(-4px);
  }
}
