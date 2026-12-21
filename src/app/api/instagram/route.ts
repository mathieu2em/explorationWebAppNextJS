import { NextResponse } from "next/server";

// Types pour les posts Instagram
interface InstagramMedia {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
  like_count?: number;
  comments_count?: number;
}

interface InstagramAPIResponse {
  data: InstagramMedia[];
  paging?: {
    cursors: {
      before: string;
      after: string;
    };
    next?: string;
  };
}

// The public snapshot is synced from @tattoomatha via Composio. Only
// permanent Sanity image URLs are stored, including covers for videos.
export const revalidate = 300;
const feedQuery = `*[_id == "instagram-tattoomatha" && _type == "instagramFeed" && username == "tattoomatha"][0].posts[username == "tattoomatha"]{
  id, media_type, caption, like_count, comments_count, permalink, timestamp,
  "media_url": image.asset->url
}`;

async function readFeed(): Promise<InstagramMedia[]> {
  const project = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
  if (!project || !dataset) return [];
  const url = new URL(`https://${project}.api.sanity.io/v2024-01-01/data/query/${dataset}`);
  url.searchParams.set("query", feedQuery);
  const res = await fetch(url, { next: { revalidate: 300 }, signal: AbortSignal.timeout(6000) });
  if (!res.ok) return [];
  const { result } = await res.json();
  if (!Array.isArray(result)) return [];
  return result.filter((p: InstagramMedia) =>
    p?.id && /^https:\/\/(www\.)?instagram\.com\/(p|reel)\/[\w-]+\/?$/.test(p.permalink) &&
    p.media_url?.startsWith(`https://cdn.sanity.io/images/${project}/${dataset}/`)
  ).slice(0, 12).map((p: InstagramMedia) => {
    const cover = p.media_url + "?w=900&fit=max&auto=format";
    return { ...p, media_url: cover, ...(p.media_type === "VIDEO" ? { thumbnail_url: cover } : {}) };
  });
}

// Cache for the direct Meta fallback
let cache: {
  data: InstagramMedia[] | null;
  timestamp: number;
} = {
  data: null,
  timestamp: 0,
};

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export async function GET() {
  try {
    const posts = await readFeed().catch(() => []);
    if (posts.length) return NextResponse.json({ posts, cached: true });

    const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
    const userId = process.env.INSTAGRAM_USER_ID || process.env.INSTAGRAM_BUSINESS_ID;

    // Vérifier si les variables d'environnement sont configurées
    if (!accessToken || !userId) {
      return NextResponse.json(
        { 
          error: "Instagram API not configured",
          message: "Veuillez configurer INSTAGRAM_ACCESS_TOKEN et INSTAGRAM_USER_ID ou INSTAGRAM_BUSINESS_ID dans .env.local"
        },
        { status: 503 }
      );
    }

    // Vérifier le cache
    const now = Date.now();
    if (cache.data && now - cache.timestamp < CACHE_DURATION) {
      return NextResponse.json({
        posts: cache.data,
        cached: true,
      });
    }

    // Appeler l'API Instagram Graph.
    // like_count/comments_count peuvent échouer selon le type de token, donc on retry sans stats si nécessaire.
    const baseFields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
    const statsFields = "like_count,comments_count";
    const limit = 12;

    const fetchInstagram = async (fields: string) => {
      const params = new URLSearchParams({
        fields,
        limit: String(limit),
        access_token: accessToken,
      });

      return fetch(`https://graph.instagram.com/v24.0/${userId}/media?${params.toString()}`, {
        next: { revalidate: 300 },
      });
    };

    let response = await fetchInstagram(`${baseFields},${statsFields}`);
    let errorData: { error?: { code?: number; message?: string } } | null = null;

    if (!response.ok) {
      const parsedError: { error?: { code?: number; message?: string } } = await response.json();
      errorData = parsedError;
      const message = parsedError.error?.message || "";

      if (message.includes("like_count") || message.includes("comments_count") || message.includes("Invalid field")) {
        response = await fetchInstagram(baseFields);
        errorData = null;
      }
    }

    if (!response.ok) {
      const finalError: { error?: { code?: number; message?: string } } = errorData || await response.json();
      console.error("Instagram API Error:", finalError);
      
      // Si le token est expiré
      if (finalError.error?.code === 190) {
        return NextResponse.json(
          { 
            error: "Token expired",
            message: "Le token Instagram a expiré. Veuillez en générer un nouveau sur developers.facebook.com"
          },
          { status: 401 }
        );
      }

      return NextResponse.json(
        { error: "Failed to fetch Instagram posts" },
        { status: response.status }
      );
    }

    const data: InstagramAPIResponse = await response.json();

    // Mettre à jour le cache
    cache = {
      data: data.data,
      timestamp: now,
    };

    return NextResponse.json({
      posts: data.data,
      cached: false,
    });
  } catch (error) {
    console.error("Instagram API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
