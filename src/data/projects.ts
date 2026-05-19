export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  category: "frontend" | "backend" | "fullstack";
}

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with real-time inventory management, secure payments, and an intuitive admin dashboard.",
    techStack: ["Next.js", "TypeScript", "MongoDB", "Stripe", "Tailwind"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    category: "fullstack",
  },
  {
    id: "2",
    title: "Task Management App",
    description: "Collaborative task management with real-time updates, Kanban boards, and team communication features.",
    techStack: ["React", "Node.js", "PostgreSQL", "WebSocket"],
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    category: "fullstack",
  },
  {
    id: "3",
    title: "Portfolio Generator",
    description: "A web-based tool that helps users create stunning portfolios with customizable templates and export options.",
    techStack: ["Next.js", "Framer Motion", "TypeScript"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    category: "frontend",
  },
  {
    id: "4",
    title: "API Gateway Service",
    description: "High-performance API gateway with rate limiting, authentication, and request transformation capabilities.",
    techStack: ["Node.js", "Express", "Redis", "Docker"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    category: "backend",
  },
  {
    id: "5",
    title: "Weather Dashboard",
    description: "Beautiful weather dashboard with interactive maps, forecasts, and severe weather alerts.",
    techStack: ["React", "D3.js", "Weather API"],
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    category: "frontend",
  },
  {
    id: "6",
    title: "Analytics Platform",
    description: "Real-time analytics dashboard with customizable widgets, data visualization, and automated reporting.",
    techStack: ["Next.js", "Python", "PostgreSQL", "Chart.js"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    category: "fullstack",
  },
];