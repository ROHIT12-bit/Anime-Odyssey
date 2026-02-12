import axios from 'axios';

const CONSUMET_URL = process.env.NEXT_PUBLIC_CONSUMET_URL || 'https://consumet-api-alpha.vercel.app'; // Stable public instance fallback

const api = axios.create({
  baseURL: CONSUMET_URL,
});

export async function getAnimeEpisodes(id: string) {
  try {
    // Using the anilist meta provider in consumet, defaulting to zoro for reliability
    const { data } = await api.get(`/meta/anilist/info/${id}?provider=zoro`);
    return data.episodes;
  } catch (error) {
    console.error('Error fetching episodes:', error);
    return [];
  }
}

export async function getStreamingLinks(episodeId: string) {
  try {
    const { data } = await api.get(`/meta/anilist/watch/${episodeId}?provider=zoro`);
    return data;
  } catch (error) {
    console.error('Error fetching streaming links:', error);
    return null;
  }
}
