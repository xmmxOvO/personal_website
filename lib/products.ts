export interface Product {
  slug: string;
  title: string;
  description: string;
  content: string;
  image: string;
  tags: string[];
}

export const products: Product[] = [
  {
    slug: "productivity-timer",
    title: "FocusFlow Timer",
    description: "A minimal productivity timer for deep work sessions.",
    content: "FocusFlow Timer is designed to help you maintain focus during work sessions. It uses the Pomodoro technique and features a distraction-free interface, custom timer settings, and detailed statistics.",
    image: "https://placehold.co/600x400/10b981/ffffff?text=FocusFlow",
    tags: ["React", "Electron", "Tailwind"],
  },
  {
    slug: "dev-dashboard",
    title: "DevDash",
    description: "All-in-one dashboard for developers to track issues and metrics.",
    content: "DevDash aggregates data from GitHub, GitLab, and Jira to provide a unified view of your development tasks. Customizable widgets allow you to track build status, pull requests, and issue velocity.",
    image: "https://placehold.co/600x400/8b5cf6/ffffff?text=DevDash",
    tags: ["Next.js", "GraphQL", "Tremor"],
  },
  {
    slug: "json-formatter",
    title: "JSON Viz",
    description: "Visual JSON editor and formatter for complex data structures.",
    content: "Stop struggling with massive JSON files. JSON Viz provides a tree view, graph view, and instant validation for your JSON data. It supports large files and includes a powerful search feature.",
    image: "https://placehold.co/600x400/f59e0b/ffffff?text=JSON+Viz",
    tags: ["Vue", "D3.js", "TypeScript"],
  },
];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

