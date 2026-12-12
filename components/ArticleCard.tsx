import type { Article } from "@/data/articles";

export default function ArticleCard({ article, index }: { article: Article; index: number }) {
  return (
    <article className="article-card">
      <div className="article-topline">
        <span className="article-number">0{index + 1}</span>
        <span className="article-category">{article.category}</span>
      </div>
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
      <div className="article-bottom">
        <span>{article.date}</span>
        <span>{article.readTime}</span>
      </div>
      <span className="sample-note">Replace with your published article</span>
    </article>
  );
}
