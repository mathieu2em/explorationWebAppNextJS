"use client";

import { useState } from "react";
import { FaHeart, FaComment, FaPlay } from "react-icons/fa";
import { useLanguage } from "@/context/LanguageContext";
import { useSocialPosts, type SocialPost } from "@/hooks/useSocialPosts";

function PostCard({ post }: { post: SocialPost }) {
  const { t, language } = useLanguage();
  const number = new Intl.NumberFormat(language, { notation: "compact" });
  const label = `${t("social.viewOn")} Instagram`;

  return (
    <a
      href={post.postUrl}
      aria-label={post.caption ? `${label} — ${post.caption}` : label}
      target="_blank"
      rel="noopener noreferrer"
      className="relative group block aspect-square overflow-hidden bg-black/5"
    >
      <img
        src={post.imageUrl}
        alt=""
        loading="lazy"
        className="w-full h-full object-cover grayscale sepia-[.12]"
      />
      {post.isVideo && (
        <FaPlay
          aria-hidden
          className="absolute top-4 right-4 text-white drop-shadow-md"
          size={13}
        />
      )}
      <div className="absolute inset-0 bg-black/70 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity flex flex-col gap-3 p-3 items-center justify-center">
        <div className="flex items-center gap-2 text-sm">
          <FaHeart /> {number.format(post.likes)}
          <FaComment className="ml-2" /> {number.format(post.comments)}
        </div>
        {post.caption && (
          <p className="text-sm text-center line-clamp-2">{post.caption}</p>
        )}
        <span className="text-xs md:text-sm underline underline-offset-4">
          {label}
        </span>
      </div>
    </a>
  );
}

export default function SocialFeed() {
  const { language } = useLanguage();
  const { posts, loading, isUsingFallback } = useSocialPosts();
  const [expanded, setExpanded] = useState(false);
  const fr = language === "fr";
  const instagram = posts.filter((post) => post.platform === "instagram");

  return (
    <section
      id="work"
      aria-labelledby="instagram-title"
      className="bg-[#f5f2eb] text-[#211f1b] px-[6vw] py-10 md:py-16 scroll-mt-16"
    >
      <div className="max-w-[1500px] mx-auto">
        <div className="flex flex-wrap gap-4 items-center justify-between mb-6 md:mb-9">
          <h2
            id="instagram-title"
            className="font-display font-normal text-[38px] md:text-[64px] leading-none tracking-[-.04em]"
          >
            <i>Instagram</i>
          </h2>
          <a
            href="https://instagram.com/tattoomatha"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs md:text-sm py-2 border-b border-current"
          >
            @tattoomatha ↗
          </a>
        </div>
        {isUsingFallback && !loading && (
          <p className="mb-4 text-sm">
            {fr ? "Sélection des archives" : "From the archive"}
          </p>
        )}
        <div
          id="instagram-posts"
          aria-busy={loading}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-[22px]"
        >
          {loading
            ? [0, 1, 2, 3].map((i) => (
                <div key={i} className="aspect-square bg-black/5" />
              ))
            : (expanded ? instagram : instagram.slice(0, 4)).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
        </div>
        <div className="mt-6 flex items-center flex-wrap justify-between gap-4 text-sm">
          {instagram.length > 4 && (
            <button
              type="button"
              aria-controls="instagram-posts"
              aria-expanded={expanded}
              onClick={() => {
                if (expanded) document.getElementById("work")?.scrollIntoView();
                setExpanded(!expanded);
              }}
              className="border-b border-current py-2"
            >
              {expanded
                ? fr
                  ? "Voir moins"
                  : "Show less"
                : fr
                  ? "Voir plus"
                  : "Show more"}
              <span className="ml-3" aria-hidden>
                {expanded ? "−" : "+"}
              </span>
            </button>
          )}
          <div className="flex gap-5 ml-auto">
            <a
              className="py-2 hover:underline underline-offset-4"
              href="https://tiktok.com/@mathieutattoomatha"
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok ↗
            </a>
            <a
              className="py-2 hover:underline underline-offset-4"
              href="https://www.facebook.com/mathieuperron1234"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
