import { HomeContent } from "@/components/HomeContent";
import { getAllPostsFromFiles } from "@/lib/posts-server";

// 中文約每分鐘 400 字
const minutesOf = (content: string) =>
  Math.max(1, Math.round(content.replace(/\s+/g, "").length / 400));

export default function Home() {
  const all = getAllPostsFromFiles();
  const posts = all
    .slice(0, 4)
    .map(({ slug, title, date, excerpt, content }) => ({
      slug,
      title,
      date,
      excerpt,
      minutes: minutesOf(content),
    }));
  return <HomeContent posts={posts} total={all.length} />;
}
