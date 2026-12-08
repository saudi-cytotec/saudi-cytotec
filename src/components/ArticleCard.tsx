import { Link } from "react-router-dom";
import type { ArticleSummary } from "../data/articleIndex";
import { getCluster } from "../utils/content";
import { IconArrowLeft } from "./icons";

/**
 * Article card — title, excerpt, category, metadata, and the thumbnail the
 * administrator explicitly selected.
 *
 * Image policy: the card shows an <img> ONLY when a thumbnail was explicitly
 * chosen for this article. With no thumbnail the card is text-only — no empty
 * image box, no placeholder, no background-image fallback, no default, cluster
 * or generated substitute.
 */
export function ArticleCard({ article }: { article: ArticleSummary }) {
  const cluster = getCluster(article.cluster);
  const thumbnail = article.thumbnail?.trim() ? article.thumbnail.trim() : "";

  return (
    <article className="card-premium group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgb(10_74_51/0.28)]">
      {thumbnail ? (
        <img
          src={thumbnail}
          alt={article.thumbnailAlt ?? ""}
          loading="lazy"
          decoding="async"
          className="h-44 w-full object-cover"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold text-sky">{cluster.title}</p>
        <h3 className="mt-2 font-display text-[1.08rem] font-bold leading-8 text-brand-deep">
          <Link to={`/blog/${article.slug}`} className="inline-block min-h-6 py-0.5 transition group-hover:text-brand">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft line-clamp-3">{article.excerpt}</p>
        <Link
          to={`/blog/${article.slug}`}
          className="mt-4 inline-flex min-h-7 items-center gap-1.5 py-1 text-sm font-bold text-brand transition hover:text-brand-deep"
        >
          اقرأ المقال
          <IconArrowLeft className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
