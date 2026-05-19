export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  publishedAt: string;
  readTime: number;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Building Performant React Applications",
    slug: "building-performant-react-applications",
    excerpt: "Learn the essential techniques for optimizing React applications, from component architecture to state management.",
    content: `
# Building Performant React Applications

Performance is crucial for delivering great user experiences. In this post, we'll explore key strategies for building fast React applications.

## 1. Optimize Component Re-renders

Use React.memo, useMemo, and useCallback strategically to prevent unnecessary re-renders.

## 2. Lazy Loading

Implement code splitting with dynamic imports to reduce initial bundle size.

## 3. Virtual Lists

For long lists, use virtualization to render only visible items.

## Conclusion

Performance optimization is an ongoing process. Measure, analyze, and optimize based on real user data.
    `,
    coverImage: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
    category: "Development",
    publishedAt: "2024-03-15",
    readTime: 8,
  },
  {
    id: "2",
    title: "The Art of Minimal Design",
    slug: "the-art-of-minimal-design",
    excerpt: "Discover how thoughtful minimalism can elevate your design work and create more impactful user experiences.",
    content: `
# The Art of Minimal Design

Minimalism isn't about removing elements—it's about intentional reduction to amplify what matters.

## Principles of Minimal Design

1. **Purposeful Space**: Every pixel should have a reason
2. **Clear Hierarchy**: Guide the user's attention naturally
3. **Limited Palette**: Use color strategically
4. **Typography as Design**: Let type carry visual weight

## When Less Is More

The best designs disappear, letting content take center stage.
    `,
    coverImage: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&q=80",
    category: "Design",
    publishedAt: "2024-02-28",
    readTime: 5,
  },
  {
    id: "3",
    title: "Mastering TypeScript Generics",
    slug: "mastering-typescript-generics",
    excerpt: "A deep dive into TypeScript generics and how they can make your code more flexible and type-safe.",
    content: `
# Mastering TypeScript Generics

Generics are one of the most powerful features in TypeScript, enabling flexible and reusable code.

## Basic Generic Syntax

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}
\`\`\`

## Generic Constraints

Use \`extends\` to constrain generic types to specific shapes.

## Practical Examples

Learn how to apply generics in real-world scenarios.
    `,
    coverImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
    category: "Development",
    publishedAt: "2024-01-20",
    readTime: 12,
  },
  {
    id: "4",
    title: "From Designer to Developer",
    slug: "from-designer-to-developer",
    excerpt: "My journey transitioning from visual design to full-stack development, and lessons learned along the way.",
    content: `
# From Designer to Developer

The boundary between design and development is increasingly blurred. Here's how I navigated the transition.

## The Mindset Shift

Design is about aesthetics and user experience. Development is about implementation and logic. Both require systematic thinking.

## Learning to Code

Start with HTML, CSS, and JavaScript. Then expand to frameworks and backend technologies.

## The Superpower

Being able to design what you can implement—and implement what you can design—is incredibly valuable.
    `,
    coverImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    category: "Career",
    publishedAt: "2024-01-05",
    readTime: 6,
  },
];