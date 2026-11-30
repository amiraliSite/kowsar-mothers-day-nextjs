export interface SocialLinkItem {
  id: 'github' | 'repo' | 'telegram' | 'linkedin';
  labelFa: string;
  labelEn: string;
  handle: string;
  href: string;
}

export const CREATOR_BRAND = {
  name: 'AMIR KING',
  roleFa: 'طراحی و توسعه اختصاصی با Next.js',
  roleEn: 'Crafted with Next.js & Luminous Motion',
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'github',
    labelFa: 'پروفایل گیت‌هاب',
    labelEn: 'GitHub Profile',
    handle: '@amiraliSite',
    href: 'https://github.com/amiraliSite',
  },
  {
    id: 'repo',
    labelFa: 'سورس پروژه',
    labelEn: 'Repository',
    handle: 'kowsar-mothers-day-nextjs',
    href: 'https://github.com/amiraliSite/kowsar-mothers-day-nextjs',
  },
  {
    id: 'telegram',
    labelFa: 'تلگرام',
    labelEn: 'Telegram',
    handle: 't.me/amiraliSite',
    href: 'https://t.me/amiraliSite',
  },
  {
    id: 'linkedin',
    labelFa: 'لینکدین',
    labelEn: 'LinkedIn',
    handle: 'in/amiraliSite',
    href: 'https://www.linkedin.com/in/amiraliSite',
  },
];
