import { MetadataRoute } from "next";
import { games } from "@/lib/data/games";
import { blogPosts } from "@/lib/data/blog";

const BASE_URL = "https://playgamehorizon.com";

// Bump when static pages (about, services, careers, contact) change.
const STATIC_PAGES_UPDATED = new Date("2026-11-29");

const parseDate = (value?: string) => {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  return new Date(value);
};

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = new Date(
    Math.max(...blogPosts.map((post) => new Date(post.date).getTime()))
  );
  const gameDates = games
    .map((game) => parseDate(game.releaseDate))
    .filter((date): date is Date => !!date);
  const latestGame = new Date(Math.max(...gameDates.map((d) => d.getTime())));
  const latestContent = latestPost > latestGame ? latestPost : latestGame;

  const staticPages = [
    { url: BASE_URL, changeFrequency: "weekly" as const, priority: 1, lastModified: latestContent },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly" as const, priority: 0.8, lastModified: STATIC_PAGES_UPDATED },
    { url: `${BASE_URL}/games`, changeFrequency: "weekly" as const, priority: 0.9, lastModified: latestGame },
    { url: `${BASE_URL}/services`, changeFrequency: "monthly" as const, priority: 0.8, lastModified: STATIC_PAGES_UPDATED },
    { url: `${BASE_URL}/blog`, changeFrequency: "daily" as const, priority: 0.8, lastModified: latestPost },
    { url: `${BASE_URL}/press`, changeFrequency: "monthly" as const, priority: 0.7, lastModified: STATIC_PAGES_UPDATED },
    { url: `${BASE_URL}/careers`, changeFrequency: "weekly" as const, priority: 0.7, lastModified: STATIC_PAGES_UPDATED },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly" as const, priority: 0.7, lastModified: STATIC_PAGES_UPDATED },
    { url: `${BASE_URL}/privacy`, changeFrequency: "yearly" as const, priority: 0.4, lastModified: STATIC_PAGES_UPDATED },
    { url: `${BASE_URL}/privacy/super-cricket-premier-league`, changeFrequency: "yearly" as const, priority: 0.4, lastModified: new Date("2026-12-04") },
    { url: `${BASE_URL}/privacy/screw-jam-wood-nuts-sort`, changeFrequency: "yearly" as const, priority: 0.4, lastModified: new Date("2026-12-12") },
    { url: `${BASE_URL}/privacy/ring-jam-rotate-rings-sort`, changeFrequency: "yearly" as const, priority: 0.4, lastModified: new Date("2026-12-08") },
    { url: `${BASE_URL}/privacy/water-sort-color-splash`, changeFrequency: "yearly" as const, priority: 0.4, lastModified: new Date("2026-12-08") },
    { url: `${BASE_URL}/privacy/carrom-disc-board-game`, changeFrequency: "yearly" as const, priority: 0.4, lastModified: new Date("2026-12-11") },
    { url: `${BASE_URL}/privacy/village-farm-simulator-2027`, changeFrequency: "yearly" as const, priority: 0.4, lastModified: new Date("2026-12-11") },
    { url: `${BASE_URL}/privacy/dessert-crush-match-3-puzzle`, changeFrequency: "yearly" as const, priority: 0.4, lastModified: new Date("2026-12-11") },
    { url: `${BASE_URL}/privacy/football-strike-soccer-league`, changeFrequency: "yearly" as const, priority: 0.4, lastModified: new Date("2026-12-11") },
    { url: `${BASE_URL}/privacy/block-combo-blast-color-2027`, changeFrequency: "yearly" as const, priority: 0.4, lastModified: new Date("2026-12-11") },
    { url: `${BASE_URL}/terms`, changeFrequency: "yearly" as const, priority: 0.4, lastModified: STATIC_PAGES_UPDATED },
  ];

  const gamePages = games.map((game) => ({
    url: `${BASE_URL}/games/${game.id}`,
    images: [`${BASE_URL}${game.image}`],
    changeFrequency: "monthly" as const,
    priority: 0.7,
    lastModified: parseDate(game.releaseDate) ?? STATIC_PAGES_UPDATED,
  }));

  const blogPages = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.id}`,
    images: [`${BASE_URL}${post.image}`],
    changeFrequency: "monthly" as const,
    priority: 0.6,
    lastModified: new Date(post.date),
  }));

  return [...staticPages, ...gamePages, ...blogPages];
}
