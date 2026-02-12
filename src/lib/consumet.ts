import axios from 'axios';

const CONSUMET_URL = process.env.NEXT_PUBLIC_CONSUMET_URL || 'https://consumet-api-alpha.vercel.app'; // Stable public instance fallback

const api = axios.create({
  baseURL: CONSUMET_URL,
});

const PROVIDERS = ['zoro', 'gogoanime', 'enime'];

export async function getAnimeEpisodes(id: string) {
  for (const provider of PROVIDERS) {
    try {
      const { data } = await api.get(`/meta/anilist/info/${id}?provider=${provider}`);
      if (data && data.episodes && data.episodes.length > 0) {
        return data.episodes;
      }
    } catch (error) {
      console.error(`Error fetching episodes from ${provider}:`, error);
    }
  }
  return [];
}

export async function getStreamingLinks(episodeId: string) {
  // We can't easily iterate providers here because episodeId is usually provider-specific
  // unless it's the meta-anilist episode ID which is supposed to be mapped.
  try {
    // Try zoro first as it's higher quality usually
    const { data } = await api.get(`/meta/anilist/watch/${episodeId}?provider=zoro`);
    if (data && data.sources && data.sources.length > 0) {
      return data;
    }

    // Fallback to gogoanime
    const fallback = await api.get(`/meta/anilist/watch/${episodeId}?provider=gogoanime`);
    if (fallback.data && fallback.data.sources && fallback.data.sources.length > 0) {
      return fallback.data;
    }

    return null;
  } catch (error) {
    console.error('Error fetching streaming links:', error);
    return null;
  }
}
