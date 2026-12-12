export type Article = {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  featured?: boolean;
  status: "sample";
};

export const articles: Article[] = [
  {
    id: 1,
    category: "Society & Culture",
    title: "The Questions We Stop Asking",
    excerpt: "A reflection on how everyday acceptance can quietly turn social problems into permanent realities.",
    date: "Featured reflection",
    readTime: "5 min read",
    featured: true,
    status: "sample"
  },
  {
    id: 2,
    category: "Education",
    title: "When Education Becomes More Than a Scorecard",
    excerpt: "Looking beyond rankings and numbers to the values, curiosity and confidence that education should nurture.",
    date: "Essay idea",
    readTime: "4 min read",
    status: "sample"
  },
  {
    id: 3,
    category: "Digital Society",
    title: "What Are We Teaching the Next Generation to Watch?",
    excerpt: "A thoughtful look at online content, responsibility and the influence of digital platforms on young minds.",
    date: "Essay idea",
    readTime: "6 min read",
    status: "sample"
  }
];
