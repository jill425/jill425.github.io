import { HomeContent } from "@/components/HomeContent";
import { getAllPostsFromFiles } from "@/lib/posts-server";

export default function Home() {
  const all = getAllPostsFromFiles();
  const posts = all.slice(0, 5).map(({ slug, title, date, excerpt, tags }) => ({
    slug,
    title,
    date,
    excerpt,
    tags,
  }));
  return <HomeContent posts={posts} postCount={all.length} />;
}
