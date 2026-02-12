import Parser from 'rss-parser';

const parser = new Parser();

export async function getLatestReleases() {
  try {
    const feed = await parser.parseURL('https://subsplease.org/rss/?1080p');
    return feed.items.map(item => ({
      title: item.title,
      link: item.link,
      pubDate: item.pubDate,
      content: item.content,
      // Extract anime title and episode from title
      // Format usually: [SubsPlease] Anime Name - 01 (1080p) [CRC]
      parsed: parseTitle(item.title || '')
    }));
  } catch (error) {
    console.error('Error fetching RSS feed:', error);
    return [];
  }
}

function parseTitle(title: string) {
  const regex = /\[SubsPlease\] (.*) - (\d+) \((\d+p)\)/;
  const match = title.match(regex);
  if (match) {
    return {
      animeTitle: match[1],
      episode: match[2],
      resolution: match[3]
    };
  }
  return {
    animeTitle: title,
    episode: '?',
    resolution: '?'
  };
}
