import { Book } from "@/navigation/RootStackNavigator";
import { NeonColors } from "@/constants/theme";

const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

export const CATEGORIES = [
  "fiction",
  "mystery",
  "romance",
  "science fiction",
  "fantasy",
  "thriller",
  "biography",
  "history",
  "science",
  "self-help",
];

interface GoogleBooksResponse {
  items?: GoogleBookVolume[];
  totalItems: number;
}

interface GoogleBookVolume {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    categories?: string[];
    description?: string;
    averageRating?: number;
    ratingsCount?: number;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
    publisher?: string;
    publishedDate?: string;
    pageCount?: number;
  };
}

function computePopularityScore(volume: GoogleBookVolume): number {
  const ratingsCount = volume.volumeInfo.ratingsCount || 0;
  const averageRating = volume.volumeInfo.averageRating || 0;

  const ratingScore = Math.min(ratingsCount / 100, 50);
  const qualityScore = averageRating * 10;

  const popularity = Math.round(ratingScore + qualityScore);
  return Math.min(Math.max(popularity, 10), 100);
}

function getNeonColor(index: number): string {
  const colors = [
    NeonColors.cyan,
    NeonColors.magenta,
    "#00FF88",
    "#FF6B00",
    "#8B5CF6",
    "#F97316",
    "#06B6D4",
    "#EC4899",
  ];
  return colors[index % colors.length];
}

function extractCoverUrl(imageLinks?: { thumbnail?: string; smallThumbnail?: string }): string {
  if (!imageLinks) {
    return "";
  }

  let url = imageLinks.thumbnail || imageLinks.smallThumbnail || "";

  if (url) {
    url = url.replace("http://", "https://");
    url = url.replace("&edge=curl", "");
    url = url.replace("zoom=1", "zoom=2");
  }

  return url;
}

function cleanDescription(description?: string): string {
  if (!description) {
    return "No description available for this book.";
  }
  let cleaned = description.replace(/<[^>]*>/g, "");
  cleaned = cleaned.replace(/&nbsp;/g, " ");
  cleaned = cleaned.replace(/&amp;/g, "&");
  cleaned = cleaned.replace(/&lt;/g, "<");
  cleaned = cleaned.replace(/&gt;/g, ">");
  cleaned = cleaned.replace(/&quot;/g, '"');
  cleaned = cleaned.replace(/&#39;/g, "'");

  if (cleaned.length > 500) {
    cleaned = cleaned.substring(0, 497) + "...";
  }

  return cleaned;
}

function transformToBook(volume: GoogleBookVolume, index: number): Book {
  const info = volume.volumeInfo;

  return {
    id: volume.id,
    title: info.title || "Untitled",
    authors: info.authors || ["Unknown Author"],
    category: info.categories?.[0]?.split(" / ")[0] || "General",
    rating: info.averageRating || 4.0,
    popularity: computePopularityScore(volume),
    cover: extractCoverUrl(info.imageLinks),
    description: cleanDescription(info.description),
    publisher: info.publisher,
    publishedDate: info.publishedDate,
    pageCount: info.pageCount,
    neonColor: getNeonColor(index),
  };
}

export async function fetchTrendingBooks(
  category: string,
  maxResults: number = 12
): Promise<Book[]> {
  try {
    const query = encodeURIComponent(`subject:${category}`);
    const url = `${BASE_URL}?q=${query}&orderBy=relevance&maxResults=${maxResults}&langRestrict=en`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data: GoogleBooksResponse = await response.json();

    if (!data.items || data.items.length === 0) {
      return [];
    }

    const books = data.items
      .filter((item) => {
        const info = item.volumeInfo;
        return info.title && info.imageLinks?.thumbnail;
      })
      .map((item, index) => transformToBook(item, index))
      .sort((a, b) => b.popularity - a.popularity);

    return books;
  } catch (error) {
    console.error("Error fetching trending books:", error);
    throw error;
  }
}

export async function fetchPopularBooks(maxResults: number = 12): Promise<Book[]> {
  try {
    const url = `${BASE_URL}?q=bestseller&orderBy=relevance&maxResults=${maxResults}&langRestrict=en`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data: GoogleBooksResponse = await response.json();

    if (!data.items || data.items.length === 0) {
      return [];
    }

    const books = data.items
      .filter((item) => {
        const info = item.volumeInfo;
        return info.title && info.imageLinks?.thumbnail;
      })
      .map((item, index) => transformToBook(item, index))
      .sort((a, b) => b.popularity - a.popularity);

    return books;
  } catch (error) {
    console.error("Error fetching popular books:", error);
    throw error;
  }
}

export async function fetchBookDetails(volumeId: string): Promise<Book | null> {
  try {
    const url = `${BASE_URL}/${volumeId}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data: GoogleBookVolume = await response.json();

    return transformToBook(data, 0);
  } catch (error) {
    console.error("Error fetching book details:", error);
    throw error;
  }
}
