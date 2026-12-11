"use client";

import Link from "next/link";
import type { Post } from "@/lib/posts";
import { useLanguage } from "@/i18n/LanguageContext";

const BLOG_INDEX_CONTENT = {
    en: { title: "Notes", empty: "No notes yet." },
    zh: { title: "筆記", empty: "還沒有筆記。" },
};

const VISIBLE_TAGS = 3;

export function BlogIndex({ posts }: { posts: Post[] }) {
    const { language } = useLanguage();
    const content = BLOG_INDEX_CONTENT[language];

    return (
        <main className="block page">
            <div className="wrap">
                <p className="eyebrow">Writing</p>
                <h1>{content.title}</h1>
                {posts.length === 0 ? (
                    <p className="sub">{content.empty}</p>
                ) : (
                    <div className="posts">
                        {posts.map((post) => (
                            <Link className="post" href={`/blog/${post.slug}`} key={post.slug}>
                                <time dateTime={post.date}>{post.date}</time>
                                <div>
                                    <strong>{post.title}</strong>
                                    <p>{post.excerpt}</p>
                                    <div className="post-meta">
                                        {post.tags.slice(0, VISIBLE_TAGS).map((tag) => (
                                            <span className="tag" key={tag}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
