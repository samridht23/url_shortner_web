import type { ShortLink } from "../types";
import { formatNumber } from "../utils/format";

type StatsCardsProps = {
  links: ShortLink[];
};

export function StatsCards({ links }: StatsCardsProps) {
  const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0);
  const activeLinks = links.filter((link) => link.status === "Active").length;

  return (
    <section className="stats-grid" aria-label="Summary">
      <article className="stat-card">
        <span>Total links</span>
        <strong>{links.length}</strong>
      </article>
      <article className="stat-card">
        <span>Active links</span>
        <strong>{activeLinks}</strong>
      </article>
      <article className="stat-card">
        <span>Total clicks</span>
        <strong>{formatNumber(totalClicks)}</strong>
      </article>
    </section>
  );
}
