type ClubLinkLike = { url: string; review_status?: string };

const reviewStatusPriority: Record<string, number> = {
  approved: 0,
  pending: 1,
  blocked: 2,
};

export function normalizeClubLinkUrl(value: string): string {
  try {
    const url = new URL(value.trim());
    url.hash = "";
    const path = url.pathname.replace(/\/+$/, "");
    return `${url.protocol.toLowerCase()}//${url.host.toLowerCase()}${path}${url.search}`;
  } catch {
    return value.trim().replace(/\/+$/, "").toLowerCase();
  }
}

export function dedupeClubLinks<T extends ClubLinkLike>(links: T[]): T[] {
  const uniqueLinks = new Map<string, T>();

  for (const link of links) {
    const key = normalizeClubLinkUrl(link.url);
    const existing = uniqueLinks.get(key);
    const newPriority = reviewStatusPriority[link.review_status ?? ""] ?? 3;
    const existingPriority = reviewStatusPriority[existing?.review_status ?? ""] ?? 3;

    if (!existing || newPriority < existingPriority) {
      uniqueLinks.set(key, link);
    }
  }

  return [...uniqueLinks.values()];
}
