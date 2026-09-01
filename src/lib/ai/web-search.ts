export type SearchResult = {
  title: string;
  url: string;
  snippet: string;
};

/** Lightweight web search for local venues, events, and tonight's happenings. */
export async function searchWeb(
  query: string,
  maxResults = 6,
): Promise<SearchResult[]> {
  if (process.env.TAVILY_API_KEY) {
    return searchTavily(query, maxResults);
  }
  return searchDuckDuckGo(query, maxResults);
}

async function searchTavily(
  query: string,
  maxResults: number,
): Promise<SearchResult[]> {
  const res = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: process.env.TAVILY_API_KEY,
      query,
      max_results: maxResults,
      search_depth: "advanced",
    }),
  });
  if (!res.ok) {
    throw new Error(`Tavily search failed: ${res.status}`);
  }
  const data = (await res.json()) as {
    results?: { title: string; url: string; content: string }[];
  };
  return (data.results ?? []).map((r) => ({
    title: r.title,
    url: r.url,
    snippet: r.content?.slice(0, 280) ?? "",
  }));
}

async function searchDuckDuckGo(
  query: string,
  maxResults: number,
): Promise<SearchResult[]> {
  const res = await fetch(
    `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`,
    {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; BashertDatePlanner/1.0; +https://github.com/daverosenwald/HorseRacing)",
      },
      signal: AbortSignal.timeout(12_000),
    },
  );
  if (!res.ok) {
    return [];
  }
  const html = await res.text();
  const results: SearchResult[] = [];
  const linkRegex =
    /class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  const links = [...html.matchAll(linkRegex)];
  const snippets = [...html.matchAll(/class="result__snippet"[^>]*>([\s\S]*?)<\/a>/g)];

  for (let i = 0; i < Math.min(links.length, maxResults); i++) {
    const [, rawUrl, rawTitle] = links[i];
    const title = stripHtml(rawTitle).trim();
    const snippet = snippets[i]
      ? stripHtml(snippets[i][1]).trim().slice(0, 280)
      : "";
    const url = decodeDuckDuckGoUrl(rawUrl);
    if (title) {
      results.push({ title, url, snippet });
    }
  }
  return results;
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
}

function decodeDuckDuckGoUrl(raw: string): string {
  try {
    const u = new URL(raw, "https://duckduckgo.com");
    const uddg = u.searchParams.get("uddg");
    return uddg ? decodeURIComponent(uddg) : raw;
  } catch {
    return raw;
  }
}

export function formatSearchResults(results: SearchResult[]): string {
  if (results.length === 0) return "No results found.";
  return results
    .map(
      (r, i) =>
        `[${i + 1}] ${r.title}\nURL: ${r.url}\n${r.snippet || "(no snippet)"}`,
    )
    .join("\n\n");
}
