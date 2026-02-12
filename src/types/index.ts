export interface Anime {
  id: number;
  idMal?: number;
  title: {
    romaji: string;
    english: string;
    native: string;
    userPreferred: string;
  };
  coverImage: {
    extraLarge: string;
    large: string;
    color: string;
  };
  bannerImage?: string;
  description: string;
  genres: string[];
  averageScore: number;
  format: string;
  status: string;
  episodes?: number;
  nextAiringEpisode?: {
    airingAt: number;
    timeUntilAiring: number;
    episode: number;
  };
  studios?: {
    nodes: { name: string }[];
  };
  characters?: {
    edges: {
      node: {
        id: number;
        name: { full: string };
        image: { large: string };
      };
      role: string;
    }[];
  };
  recommendations?: {
    nodes: {
      mediaRecommendation: {
        id: number;
        title: {
          romaji: string;
          english: string;
          userPreferred: string;
        };
        coverImage: { large: string };
        format: string;
      };
    }[];
  };
}

export interface Episode {
  id: string;
  number: number;
  title?: string;
  image?: string;
  description?: string;
}

export interface StreamingData {
  sources: {
    url: string;
    isM3U8: boolean;
    quality: string;
  }[];
  subtitles?: {
    url: string;
    lang: string;
  }[];
}
