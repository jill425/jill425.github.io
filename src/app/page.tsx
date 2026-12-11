import { HomeContent } from "@/components/HomeContent";
import { getAllPostsFromFiles } from "@/lib/posts-server";

export default function Home() {
  const posts = getAllPostsFromFiles()
    .slice(0, 6)
    .map(({ slug, title, date, tags, excerpt, category }) => ({
      slug,
      title,
      date,
      tags,
      excerpt,
      category,
    }));
  return <HomeContent posts={posts} />;
}
