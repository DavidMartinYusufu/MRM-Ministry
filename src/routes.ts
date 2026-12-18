export type PageId =
  | 'home'
  | 'about'
  | 'hbi'
  | 'ministries'
  | 'juya-ni'
  | 'sons-and-daughters'
  | 'invite-the-apostle'
  | 'prayer-request'
  | 'support'
  | 'politics';

interface RouteConfig {
  path: string;
  title: string;
  aliases?: string[];
}

export const PAGE_ROUTES: Record<PageId, RouteConfig> = {
  home: {
    path: '/',
    title: 'Majalisan Ruhu Maitsarki Outreach Ministries Inc. | Holy Ghost Parliament Nigeria',
    aliases: ['/home'],
  },
  about: {
    path: '/about/',
    title: 'About the Ministry | Majalisan Ruhu Maitsarki Outreach Ministries Inc.',
  },
  hbi: {
    path: '/hbi/',
    title: 'Holy Ghost Bible Institute (HBI) | Majalisan Ruhu Maitsarki',
    aliases: ['/bible-institute'],
  },
  ministries: {
    path: '/outreaches/',
    title: 'Outreaches & Ministry Expressions | Majalisan Ruhu Maitsarki',
    aliases: ['/ministries'],
  },
  'juya-ni': {
    path: '/juya-ni/',
    title: 'Juya Ni Album | Majalisan Ruhu Maitsarki',
  },
  'sons-and-daughters': {
    path: '/sons-and-daughters/',
    title: 'Sons & Daughters Registration | Majalisan Ruhu Maitsarki',
  },
  'invite-the-apostle': {
    path: '/invite-the-apostle/',
    title: 'Invite the Apostle | Majalisan Ruhu Maitsarki',
  },
  'prayer-request': {
    path: '/prayer-request/',
    title: 'Submit Prayer Request | Majalisan Ruhu Maitsarki',
  },
  support: {
    path: '/support/',
    title: 'Support / Partner | Majalisan Ruhu Maitsarki',
  },
  politics: {
    path: '/politics/',
    title: 'Kingdom Politics | Majalisan Ruhu Maitsarki',
  },
};

function normalizePathname(pathname: string): string {
  const cleaned = pathname.trim().toLowerCase();
  if (!cleaned || cleaned === '/') return '/';
  return cleaned.endsWith('/') ? cleaned.slice(0, -1) : cleaned;
}

export function getTabFromPath(pathname: string): PageId {
  const normalized = normalizePathname(pathname);

  for (const [id, config] of Object.entries(PAGE_ROUTES) as [PageId, RouteConfig][]) {
    if (normalizePathname(config.path) === normalized) {
      return id;
    }
    if (config.aliases?.some((alias) => normalizePathname(alias) === normalized)) {
      return id;
    }
  }

  return 'home';
}

export function getPathFromTab(tab: string): string {
  if (tab in PAGE_ROUTES) {
    return PAGE_ROUTES[tab as PageId].path;
  }
  return '/';
}

export function getTitleFromTab(tab: string): string {
  if (tab in PAGE_ROUTES) {
    return PAGE_ROUTES[tab as PageId].title;
  }
  return PAGE_ROUTES.home.title;
}
