import { GraphQLClient, gql } from 'graphql-request';

const ANILIST_URL = 'https://graphql.anilist.co';

export const client = new GraphQLClient(ANILIST_URL);

export const TRENDING_QUERY = gql`
  query ($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(sort: TRENDING_DESC, type: ANIME) {
        id
        idMal
        title {
          romaji
          english
          native
          userPreferred
        }
        coverImage {
          extraLarge
          large
          color
        }
        bannerImage
        description
        genres
        averageScore
        format
        status
        episodes
        nextAiringEpisode {
          airingAt
          timeUntilAiring
          episode
        }
      }
    }
  }
`;

export const POPULAR_QUERY = gql`
  query ($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(sort: POPULARITY_DESC, type: ANIME) {
        id
        idMal
        title {
          romaji
          english
          native
          userPreferred
        }
        coverImage {
          extraLarge
          large
          color
        }
        bannerImage
        description
        genres
        averageScore
        format
        status
        episodes
        nextAiringEpisode {
          airingAt
          timeUntilAiring
          episode
        }
      }
    }
  }
`;

export const TOP_RATED_QUERY = gql`
  query ($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(sort: SCORE_DESC, type: ANIME) {
        id
        idMal
        title {
          romaji
          english
          native
          userPreferred
        }
        coverImage {
          extraLarge
          large
          color
        }
        bannerImage
        description
        genres
        averageScore
        format
      }
    }
  }
`;

export const SEARCH_QUERY = gql`
  query ($search: String, $page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(search: $search, type: ANIME) {
        id
        idMal
        title {
          romaji
          english
          native
          userPreferred
        }
        coverImage {
          extraLarge
          large
          color
        }
        bannerImage
        description
        genres
        averageScore
        format
      }
    }
  }
`;

export const ANIME_DETAILS_QUERY = gql`
  query ($id: Int) {
    Media(id: $id, type: ANIME) {
      id
      idMal
      title {
        romaji
        english
        native
        userPreferred
      }
      coverImage {
        extraLarge
        large
        color
      }
      bannerImage
      description
      genres
      averageScore
      format
      status
      episodes
      season
      seasonYear
      duration
      studios(isMain: true) {
        nodes {
          name
        }
      }
      characters(sort: [ROLE, RELEVANCE], perPage: 10) {
        edges {
          node {
            id
            name {
              full
            }
            image {
              large
            }
          }
          role
        }
      }
      recommendations(perPage: 10) {
        nodes {
          mediaRecommendation {
            id
            title {
              romaji
              english
              userPreferred
            }
            coverImage {
              large
            }
            format
          }
        }
      }
    }
  }
`;

export async function getTrending(page = 1, perPage = 20) {
  return client.request(TRENDING_QUERY, { page, perPage });
}

export async function getPopular(page = 1, perPage = 20) {
  return client.request(POPULAR_QUERY, { page, perPage });
}

export async function getTopRated(page = 1, perPage = 20) {
  return client.request(TOP_RATED_QUERY, { page, perPage });
}

export async function searchAnime(search: string, page = 1, perPage = 20) {
  return client.request(SEARCH_QUERY, { search, page, perPage });
}

export async function getAnimeDetails(id: number) {
  return client.request(ANIME_DETAILS_QUERY, { id });
}

const titleIdCache = new Map<string, number | null>();

export async function findAnimeIdByTitle(title: string): Promise<number | null> {
  if (titleIdCache.has(title)) return titleIdCache.get(title)!;

  try {
    const data: any = await client.request(SEARCH_QUERY, { search: title, page: 1, perPage: 1 });
    const id = data?.Page?.media[0]?.id || null;
    titleIdCache.set(title, id);
    return id;
  } catch (error) {
    console.error(`Error finding ID for ${title}:`, error);
    return null;
  }
}
