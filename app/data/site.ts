export const siteName = "Marcio Monzon";

function normalizeUrl(url: string) {
  return url.replace(/\/+$/, "");
}

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL);
  }

  const repository = process.env.GITHUB_REPOSITORY?.split("/");
  if (repository && repository.length === 2) {
    const [owner, name] = repository;
    if (name.endsWith(".github.io")) {
      return `https://${name}`;
    }
    if (process.env.GITHUB_ACTIONS === "true") {
      return `https://${owner}.github.io/${name}`;
    }
  }

  return "https://marciomonzon.github.io/developer-blog";
}
