import { IMAGE_ASSETS } from '../data/image-assets';

export const localizeImageUrl = (src: string): string => {
  const asset = IMAGE_ASSETS[src];
  if (asset) {
    return asset.src;
  }

  if (!/^https?:\/\//i.test(src)) {
    return src;
  }

  const url = new URL(src);
  if (!['localhost', '127.0.0.1', '::1'].includes(url.hostname.toLowerCase())) {
    return src;
  }

  return `${url.pathname}${url.search}${url.hash}`;
};

export const localizeImageReferences = <T>(value: T, imageContext = false): T => {
  if (typeof value === 'string') {
    return (imageContext ? localizeImageUrl(value) : value) as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => localizeImageReferences(item, imageContext)) as T;
  }

  if (value !== null && typeof value === 'object') {
    const localized = Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [
        key,
        localizeImageReferences(nestedValue, imageContext || key === 'image' || key === 'gallery'),
      ])
    );
    return localized as T;
  }

  return value;
};
