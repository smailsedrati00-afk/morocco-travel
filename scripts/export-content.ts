import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { BLOG_DATA } from '../src/data/blog';
import { CITIES_DATA } from '../src/data/cities';
import { EXPERIENCES_DATA } from '../src/data/experiences';
import { GASTRONOMY_DATA } from '../src/data/gastronomy';
import { HOTELS_DATA } from '../src/data/hotels';
import { MOROCCO_IMAGES } from '../src/data/images';
import { MONUMENTS_DATA } from '../src/data/monuments';
import { NATURE_DATA } from '../src/data/nature';
import { PACKAGES_DATA } from '../src/data/packages';
import { REGIONS_DATA } from '../src/data/regions';
import { localizeImageReferences, localizeImageUrl } from '../src/utils/imageAssets';

const outputPath = resolve(process.cwd(), 'morocco-travel-api/database/seeders/content.json');
const collections = localizeImageReferences({
    regions: REGIONS_DATA,
    cities: CITIES_DATA,
    monuments: MONUMENTS_DATA,
    natureSites: NATURE_DATA,
    experiences: EXPERIENCES_DATA,
    gastronomy: GASTRONOMY_DATA,
    hotels: HOTELS_DATA,
    packages: PACKAGES_DATA,
    blogArticles: BLOG_DATA,
});
const content = {
  collections,
  siteImages: Object.fromEntries(
    Object.entries(MOROCCO_IMAGES).map(([key, src]) => [key, localizeImageUrl(src)])
  ),
};

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${JSON.stringify(content, null, 2)}\n`, 'utf8');
console.log(`Exported site content to ${outputPath}`);
