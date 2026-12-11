import { HomeContent, type PostSummary } from "@/components/HomeContent";
import { getAllPostsFromFiles } from "@/lib/posts-server";

export default function Home() {
  const posts = getAllPostsFromFiles();
  const toSummary = ({ slug, title, date, tags }: PostSummary) => ({
    slug,
    title,
    date,
    tags,
  });
  const weekly = posts
    .filter((p) => p.category === "weekly")
    .slice(0, 3)
    .map(toSummary);
  const articles = posts
    .filter((p) => p.category !== "weekly")
    .slice(0, 3)
    .map(toSummary);
  return <HomeContent weekly={weekly} articles={articles} />;
}
