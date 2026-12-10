import { localizeImageUrl } from './imageAssets';

const trimTrailingSlashes = (value: string): string => value.replace(/\/+$/, '');

export const API_BASE_URL = trimTrailingSlashes(import.meta.env.VITE_API_BASE_URL || '');
const IMAGE_BASE_URL = trimTrailingSlashes(import.meta.env.VITE_IMAGE_BASE_URL || '');

export const apiUrl = (path: string): string => `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;

export const resolveImageUrl = (src: string): string => {
  const localizedSrc = localizeImageUrl(src);
  if (!localizedSrc || /^(https?:|data:|blob:)/i.test(localizedSrc) || localizedSrc.startsWith('//')) {
    return localizedSrc;
  }

  const url = new URL(localizedSrc, window.location.origin);
  const hostname = url.hostname.toLowerCase();
  const isLocalhost = ['localhost', '127.0.0.1', '::1'].includes(hostname);
  const isRelative = !/^[a-z][a-z\d+.-]*:/i.test(localizedSrc);

  if (!isRelative && !isLocalhost) {
    return localizedSrc;
  }

  const baseUrl = url.pathname.startsWith('/storage/')
    ? API_BASE_URL || IMAGE_BASE_URL || window.location.origin
    : IMAGE_BASE_URL || window.location.origin;

  return `${baseUrl}${url.pathname}${url.search}${url.hash}`;
};
