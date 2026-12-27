export const SITE = {
  title: 'Reese / life',
  subtitle: 'After Hours · 潮汐与暗房',
  description: '白昼在 Academic 主站做 AI Infra Research；夜晚在这里收留散文与未完成的断章、电影放映室、思辨建模与午夜书桌。',
  author: 'Reese',
  email: 'yudan33668@gmail.com',
  github: 'https://github.com/reeseliao',
  academicUrl: 'https://reeseliao.github.io/',
};

/**
 * Safely prepend Astro's configured BASE_URL (/life/) to internal paths.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}
