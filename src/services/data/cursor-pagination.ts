function* linkHeaderGenerator(linkHeader: string | null): Generator<[string, string]> {
  if (!linkHeader) return;
  
  const segments = linkHeader.split(',');
  
  for (const segment of segments) {
    const match = segment.match(/<([^>]+)>;\s*rel="([^"]+)"/);
    if (match) {
      const [, url, rel] = match;
      yield [rel, url];
    }
  }
}

function parseLinkHeader(linkHeader: string | null): Record<string, string> {
  const links: Record<string, string> = {};
  
  for (const [rel, url] of linkHeaderGenerator(linkHeader)) {
    links[rel] = url;
  }
  
  return links;
}

function extractCursorFromUrl(url: string, paramName: string = 'after'): string | null {
  try {
    const urlObj = new URL(url);
    return urlObj.searchParams.get(paramName);
  } catch (error) {
    console.error('Failed to extract cursor from URL:', error);
    return null;
  }
}

export { parseLinkHeader, extractCursorFromUrl };
